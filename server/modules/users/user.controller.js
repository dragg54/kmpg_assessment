import UserService from "./user.service.js"

class UserController{
  constructor(){
    this.userService = new UserService()
  }

  login = async(req, res) =>{
    const result = await this.userService.login(req.body)
    res.cookie('token', result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000,
    });
    return res.json({
      data: result,
      msg: "User logged in",
      code: "LOGIN_SUCCESS"
    })
  }
}

export default UserController;