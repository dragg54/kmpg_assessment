import { Router } from "express"
import UserController from "./user.controller.js"
import { validate } from "../../middlewares/Validate.js"
import userValidationSchema from "./user.schema.js"

const userRoute = Router()
const userController = new UserController()
userRoute.post("/login", validate(userValidationSchema), userController.login)

export default userRoute



