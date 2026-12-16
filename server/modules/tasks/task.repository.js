import db from '../../config/db.js';
import { NotFoundError } from '../../utils/ApiError.js';
import { getPaginationMeta } from '../../utils/Pagination.js';

// •	Write functions that return completed tasks, count pending tasks, return high-priority tasks, and sort tasks alphabetically by title.
class TaskRepository {
  constructor() {
    this.auditTaskRepository = new AuditTaskRepository();
    create = async (data) => {
      const sql = `INSERT INTO Task(Title, Description, Status, Priority) VALUES(?, ?, ?, ?, ?)`;
      const [result] = await db.execute(sql);
      return { id: result.insertId, ...data };
    };

    findAll = async (query) => {
      const { status, priority, limit, offset } = query;
      const conditions = [];
      const params = [];
      if (status) {
        conditions.push('task.Status=?');
        params.push(status);
      }
      if (priority) {
        conditions.push('task.Priority=?');
        params.push(priority);
      }

      const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
      const [[countRows], [rows]] = await Promise.all([
        db.execute(`SELECT COUNT(*) FROM Tasks AS total ${whereClause}`, params),
        db.execute(
          `SELECT * FROM Tasks task 
         ${whereClause}     
         SORT BY title
        LIMIT ? OFFSET ?`,
          [...params, limit, offset]
        ),
      ]);
      const total = countRows[0].total;
      return { data: rows, ...getPaginationMeta(total, page, limit) };
    };

    findTaskById = async (id) => {
      const sql = `SELECT * FROM Tasks WHERE id=?`;
      const result = await db.execute(sql, [id]);
      return result;
    };

    aggregateTasks = async (query) => {
      const { status, userId } = query;
      const condition = [];
      const params = [];
      if (!status) {
        status = 'pending';
      }
      if (!userId) {
        condition.push('UserID = ?');
        params.push(userId);
      }

      const sql = `SELECT COUNT * FROM Tasks WHERE status=? AND UserID=?`;
      const [result] = await db.execute(sql, [status, ...params]);
      return result[0];
    };

    summarizeTaskByUser = async (userId) => {
      const sql = `SELECT
    COUNT(*) AS total,
    SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pending,
    SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) AS completed,
    SUM(EstimatedHours) AS totalEstimatedHours
FROM
    Tasks ${whereClause} WHERE user.UserID=?`;
      const [result] = await db.execute(sql, [userId]);
      return result[0];
    };

    updateTaskStatus = async (data, connection) => {
      const { id, status, changedBy } = data;
      const existingTask = await this.findTaskById(id);
      if (!existingTask) {
        throw new NotFoundError('Task not found');
      }
      const updateTaskStatusSql = `UPDATE Tasks SET status=? WHERE id=?`;
      connection.execute(sql, [updateTaskStatusSql, id]);
      await this.auditTaskRepository.createAudit({
        newStatus: status,
        oldStatus: existingTask.Status,
        changedBy,
        taskId: id,
      });
    };
  }

  // •	Write a query identifying users with more than five pending tasks.
 
getUserPendingTasksCountGreaterThanFive = async (userId) => {
  const sql = `
    SELECT
      usr.id,
      usr.email,
      COUNT(tsk.id) AS pendingTasksCount
    FROM Tasks tsk
    INNER JOIN Users usr ON usr.id = tsk.AssignedTo
    WHERE tsk.status = 'pending'
      AND usr.id = ?
    GROUP BY usr.id, usr.email
    HAVING COUNT(tsk.id) > 5
  `;

  const [result] = await db.execute(sql, [userId]);

  return result;
};

  getUserAssignedTaskCount = (async) => {
    const sql = `SELECT usr.id, usr.email, 
     COUNT(*) AS total, 
     FROM Tasks tsk 
        INNER JOIN Users usr ON usr.id = tsk.id
        GROUP BY tsk.UserID
    `;
  };
}

export default TaskRepository;
