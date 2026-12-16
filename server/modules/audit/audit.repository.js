class AuditTaskRepository{
  createAudit = async(data, connection) =>{
    const { taskId, changedBy, oldStatus } = data
    const sql = `INSERT INTO AuditTasks(TaskId, ChangedBy, OldStatus) VALUES(?, ?, ?)`
    const [result] = await connection.execute(sql)
    return result
  }
}