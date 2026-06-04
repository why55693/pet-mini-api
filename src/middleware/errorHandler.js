// 更新的错误处理中间件
const logger = require('./logger');
const ResponseHandler = require('./response');
const { AppError } = require('./errors');

const errorHandler = (err, req, res, next) => {
  // 记录错误
  logger.error('API Error', {
    message: err.message,
    statusCode: err.statusCode || 500,
    path: req.path,
    method: req.method,
    stack: err.stack
  });

  // 设置状态码
  const statusCode = err.statusCode || 500;
  const message = err.message || '服务器内部错误';

  // 返回错误响应
  ResponseHandler.error(res, message, statusCode, err.errors || null);
};

const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

module.exports = { errorHandler, asyncHandler };
