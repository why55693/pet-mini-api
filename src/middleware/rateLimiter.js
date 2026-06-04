// 请求速率限制中间件（简单实现）
const logger = require('../utils/logger');

class RateLimiter {
  constructor(windowMs = 15 * 60 * 1000, max = 100) {
    this.windowMs = windowMs;
    this.max = max;
    this.requests = new Map();
  }

  middleware() {
    return (req, res, next) => {
      const now = Date.now();
      const ip = req.ip;
      const key = `${ip}`;

      if (!this.requests.has(key)) {
        this.requests.set(key, []);
      }

      const timestamps = this.requests.get(key);
      // 清除过期的请求记录
      const validTimestamps = timestamps.filter(t => now - t < this.windowMs);

      if (validTimestamps.length >= this.max) {
        logger.warn('Rate Limit Exceeded', { ip, requestCount: validTimestamps.length });
        return res.status(429).json({
          success: false,
          message: '请求过于频繁，请稍后再试'
        });
      }

      validTimestamps.push(now);
      this.requests.set(key, validTimestamps);
      next();
    };
  }
}

module.exports = RateLimiter;
