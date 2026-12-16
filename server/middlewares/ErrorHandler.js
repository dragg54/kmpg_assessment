import logger from "../configs/logger.js";
import { ApiError } from "../utils/ApiError.js";

const errorHandler = (err, req, res, next) => {
    const isOperational = err instanceof ApiError;

    if (!isOperational) {
        logger.error({
            err,
            method: req.method,
            url: req.originalUrl
        }, 'Unexpected application error');
    } else {
        logger.warn({
            statusCode: err.statusCode,
            method: req.method,
            url: req.originalUrl
        }, err.message);
    }

    const statusCode = isOperational ? err.statusCode : 500;
    return res.status(statusCode).json({
        success: false,
        message: isOperational
            ? err.message
            : 'Internal server error'
    });
};

export default errorHandler;