// 配置文件 - 集中管理所有配置
require('dotenv').config();

module.exports = {
  // 服务器配置
  server: {
    port: process.env.PORT || 3000,
    env: process.env.NODE_ENV || 'development',
    isDev: process.env.NODE_ENV !== 'production'
  },

  // 数据库配置
  database: {
    type: process.env.DB_TYPE || 'memory', // memory, mongodb, postgresql
    url: process.env.DATABASE_URL || 'mongodb://localhost:27017/pet-mini-api',
    host: process.env.DATABASE_HOST || 'localhost',
    port: process.env.DATABASE_PORT || 27017,
    name: process.env.DATABASE_NAME || 'pet_mini_db',
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD
  },

  // JWT 配置
  jwt: {
    secret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
    expiry: process.env.JWT_EXPIRY || '24h',
    refreshExpiry: process.env.JWT_REFRESH_EXPIRY || '7d'
  },

  // CORS 配置
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true
  },

  // API 速率限制
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW || '15') * 60 * 1000, // 15 分钟
    max: parseInt(process.env.RATE_LIMIT_MAX || '100') // 限制 100 个请求
  },

  // 邮件配置
  email: {
    service: process.env.EMAIL_SERVICE || 'gmail',
    user: process.env.EMAIL_USER,
    password: process.env.EMAIL_PASSWORD,
    from: process.env.EMAIL_FROM || 'noreply@petminiapi.com'
  },

  // 日志配置
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    format: process.env.LOG_FORMAT || 'json'
  },

  // 上传配置
  upload: {
    maxFileSize: parseInt(process.env.MAX_FILE_SIZE || '5242880'), // 5MB
    uploadDir: process.env.UPLOAD_DIR || './uploads',
    allowedMimes: ['image/jpeg', 'image/png', 'image/gif']
  }
};
