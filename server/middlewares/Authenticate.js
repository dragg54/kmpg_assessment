import jsonwebtoken from 'jsonwebtoken';
import { UnauthorizedError } from '../utils/ApiError.js';
import dotenv from 'dotenv';

dotenv.config({});

function authenticate(req, res, next) {
  try {
    let token  = req.cookies?.token;
    if (!token) {
      const authHeader = req.headers.authorization
      if(!authHeader || !authHeader.startsWith('Bearer')){
        return next(new UnauthorizedError('Authentication required'));
      }
      token = authHeader.split(' ')[1]
    }
    const user = jsonwebtoken.verify(token, process.env.JWT_SECRET);
    if (!user) {
      return next(new UnauthorizedError('Authentication required'));
    }
    req.user = user;
    next();
  } catch (err) {
    return next(new UnauthorizedError('Invalid or expired token'));
  }
}

export default authenticate;
