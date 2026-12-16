import { ValidationError } from '../../utils/ApiError.js';
import { getPagination } from '../../utils/Pagination.js';
import TaskService from './task.service.js';

class TaskController {
  constructor() {
    this.taskService = new TaskService();
  }

  async createTask(req, res) {
    const result = await this.taskService.createTask(req.body);
    return res.status(201).json({
      data: result,
      msg: 'Task created',
      code: 'TASK_CREATED',
    });
  }

  async updateTask(req, res) {
    const { id } = req.params;
    const result = await this.taskService.findTaskById(id);
    return res.json({
      data: result,
      msg: 'Task Updated',
      code: 'TASK_CREATED',
    });
  }

  async updateTaskStatus(req, res) {
    const { id } = req.params;
    const result = await this.taskService.updateTaskStatus(id);
    return res.json({
      data: result,
      msg: 'Task Status Updated',
      code: 'TASK_CREATED',
    });
  }

  async findTaskById(req, res) {
    const { id } = req.params;
    const result = await this.taskService.findTaskById(id);
    return res.json({
      data: result,
      msg: 'Result retrieved',
      code: 'RESULT_RERIEVED',
    });
  }

  async findTasks(req, res) {
    const query = req.query;
    const { page, offset, limit } = getPagination(query);
    const result = await this.taskService.findTasks({ ...query, page, offset, limit });
    return res.json({
      data: result,
      msg: 'Result retrieved',
      code: 'RESULT_RERIEVED',
    });
  }
}

export default TaskController
