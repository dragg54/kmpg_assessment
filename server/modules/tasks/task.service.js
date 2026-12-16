import db from '../../config/db';
import { ValidationError } from '../../utils/ApiError';
import TaskRepository from './task.repository';

class TaskService {
  constructor() {
    this.taskRepository = new TaskRepository();
  }

  async createTask(data) {
    try {
      const { title, description, status, priority, estimatedHours } = data;
      return await this.taskRepository.create({
        title,
        description,
        status,
        priority,
        estimatedHours,
      });
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        throw new DuplicateError('Task already exists');
      }
      throw error;
    }
  }

  async updateTask(data) {
    const { id, title, description, status, priority, estimatedHours } = data;
    try {
      const existingDept = await this.taskRepository.findById(id);
      if (!existingDept) {
        throw new NotFoundError('Task must exist before it can be updated');
      }
      return await this.taskRepository.updateById({
        id,
        title,
        description,
        status,
        priority,
        estimatedHours,
      });
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        throw new DuplicateError('Task already exists');
      }
      throw error;
    }
  }

  async findTaskById(id) {
    const existingDept = await this.taskRepository.findById(id);
    if (!existingDept) {
      throw new NotFoundError(`Task with id ${id} not found`);
    }
    return existingDept;
  }

  async findTasks(query) {
    const { page, offset, limit } = getPagination(query);
    return await this.taskRepository.findAll({ ...query, page, offset, limit });
  }

  async summarizeTaskByUser(userId) {
    if (!userId) {
      throw ValidationError('Invalid request: User id required');
    }
    return await this.taskRepository.summarizeTaskByUser(userId);
  }

  updateTaskStatus = async (data) => {
    const connection = db.getConnection();
    try {
      await this.taskRepository.updateTaskStatus(data);
      await connection.commit();
    } catch (err) {
      (await connection).rollback();
    }
  };
}

export default TaskService;
