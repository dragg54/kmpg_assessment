import { ForbiddenError } from "../utils/ApiError"

function authorize(...permittedRoles){
  return (req, res, next) =>{
    const userRoles = req.user.roles
    if(!req.user){
      return next(new ForbiddenError("Access denied"))
    }
    if(!permittedRoles.every(role => userRoles.includes(role))){
      return next(new ForbiddenError("Insufficient permission"))
    }
    next()
  }
}