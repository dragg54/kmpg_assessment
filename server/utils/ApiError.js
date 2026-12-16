export class ApiError extends Error {
  constructor(message, statusCode = 500, code = 'INTERNAL_ERROR') {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class NotFoundError extends ApiError {
  constructor(message = 'Not found') { super(message, 404, 'NOT_FOUND'); }
}

export class ValidationError extends ApiError {
  constructor(message = 'Invalid input') { super(message, 400, 'VALIDATION_ERROR'); }
}

export class DuplicateError extends ApiError {
  constructor(message = 'Duplicate record') { super(message, 409, 'DUPLICATE_ERROR'); }
}

export class UnauthorizedError extends ApiError {
  constructor(message = 'Authentication required') { super(message, 401, 'UNAUTHORIZED'); }
}

// 403: authenticated but not allowed
export class ForbiddenError extends ApiError {
  constructor(message = 'You do not have permission to perform this action') {
    super(message, 403, 'FORBIDDEN');
  }
}