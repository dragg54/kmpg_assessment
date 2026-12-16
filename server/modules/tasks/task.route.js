import { Router } from "express"
import authenticate from "../../middlewares/Authenticate.js"
import TaskController from "./task.controller.js"

const taskRoute = Router()
const taskController = new TaskController()

taskRoute.post("/", authenticate, taskController.createTask)
taskRoute.get("/", authenticate, taskController.findTasks)
taskRoute.get("/:id", authenticate, taskController.findTaskById)
taskRoute.put("/:id", authenticate, taskController.updateTask)
taskRoute.patch("/:id/status", authenticate, taskController.updateTaskStatus)

export default taskRoute