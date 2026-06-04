// 错误处理中间件
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);
  
  // 默认错误信息
  let statusCode = err.statusCode || 500;
  let message = err.message || '服务器内部错误';
  
  // 特定错误处理
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = '数据验证失败';
  } else if (err.name === 'NotFoundError') {
    statusCode = 404;
    message = '资源未找到';
  } else if (err.name === 'UnauthorizedError') {
    statusCode = 401;
    message = '未授权';
  }
  
  res.status(statusCode).json({
    success: false,
    error: message,
    timestamp: new Date().toISOString()
  });
};

const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

module.exports = { errorHandler, asyncHandler };
