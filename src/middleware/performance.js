// 性能监控中间件
const logger = require('../utils/logger');

const performanceMonitor = (req, res, next) => {
  const startTime = process.hrtime.bigint();

  res.on('finish', () => {
    const endTime = process.hrtime.bigint();
    const duration = Number(endTime - startTime) / 1000000; // 转换为毫秒

    // 如果响应时间超过 1 秒，记录警告
    if (duration > 1000) {
      logger.warn('Slow API Request', {
        method: req.method,
        path: req.path,
        duration: `${duration.toFixed(2)}ms`,
        status: res.statusCode
      });
    }
  });

  next();
};

module.exports = { performanceMonitor };
