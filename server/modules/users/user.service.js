import { DuplicateError, NotFoundError, UnauthorizedError, ValidationError } from "../../utils/ApiError.js";
import UserRepository from "./user.repository.js";
import bcrypt from 'bcrypt'
import jsonwebtoken from 'jsonwebtoken'

class UserService {
  constructor() {
    this.userRepository = new UserRepository();
  }
 createUser = async(data, connection)=> {
    try {
      const { firstName, lastName , email,
        jobTitle,
        employmentStatus} = data;
       const result = await this.userRepository.create({
        firstName,
        lastName,
        email,
        jobTitle,
        employmentStatus
       }, connection);
       logger.info("User created")
       return result
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        throw new DuplicateError('User already exists');
      }
      throw error;
    }
  }

  updateUser = async(data)=> {
    const {id, email} = data;
    try {
      const existingDept = await this.userRepository.findById(id);
      if (!existingDept) {
        throw new NotFoundError('User must exist before it can be updated');
      }
      const result = await this.userRepository.updateById({
        id,
        email,
      });
      logger.info("User updated")
      return result
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        throw new DuplicateError('User already exists');
      }
      throw error;
    }
  }
  async deleteUser(id) {
    const existingDept = await this.userRepository.findById(id);
    if (!existingDept) {
      throw new NotFoundError('User must exist before it can be deleted');
    }
    return await this.userRepository.deleteById({ id });
  }

  login = async(data) =>{
    const {email, password} = data
    const existingUser = await this.userRepository.findByEmail(email)
    if(!existingUser){
      throw new NotFoundError('User does not exist')
    }
    const isValidPassword = await bcrypt.compare(password, existingUser.password)
    if(!isValidPassword){
      throw new UnauthorizedError("Invalid email or password")
    }
    const token = jsonwebtoken.sign({id: existingUser.id}, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '1d',
      algorithm: 'HS256'
    })
    return {id: existingUser.id, email: existingUser.email, token}
  }
}

export default UserService