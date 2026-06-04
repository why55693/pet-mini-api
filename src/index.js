const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const config = require('./config');
const logger = require('./utils/logger');
const RateLimiter = require('./middleware/rateLimiter');
const { performanceMonitor } = require('./middleware/performance');
const { requestLogger } = require('./middleware/logger');

// Routes
const petRoutes = require('./routes/pets');
const userRoutes = require('./routes/users');
const authRoutes = require('./routes/auth');
const medicalRecordsRoutes = require('./routes/medicalRecords');
const servicesRoutes = require('./routes/services');
const appointmentsRoutes = require('./routes/appointments');
const analyticsRoutes = require('./routes/analytics');
const systemRoutes = require('./routes/system');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = config.server.port;

// ==================== 中间件 ====================

// CORS
app.use(cors(config.cors));

// 请求体解析
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 速率限制
const rateLimiter = new RateLimiter(
  config.rateLimit.windowMs,
  config.rateLimit.max
);
app.use('/api/', rateLimiter.middleware());

// 性能监控
app.use(performanceMonitor);

// 请求日志
app.use(requestLogger);

// ==================== 路由 ====================

// 系统路由
app.use('/api/system', systemRoutes);

// 业务路由
app.use('/api/auth', authRoutes);
app.use('/api/pets', petRoutes);
app.use('/api/users', userRoutes);
app.use('/api/medical-records', medicalRecordsRoutes);
app.use('/api/services', servicesRoutes);
app.use('/api/appointments', appointmentsRoutes);
app.use('/api/analytics', analyticsRoutes);

// 快捷方式
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    version: '2.0.0'
  });
});

app.get('/api/docs', (req, res) => {
  res.redirect('/api/system/docs');
});

// 404 处理
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: '请求的路由不存在',
    path: req.path,
    method: req.method
  });
});

// 错误处理
app.use(errorHandler);

// ==================== 启动服务器 ====================

app.listen(PORT, () => {
  logger.info('🐾 服务器启动成功', {
    port: PORT,
    environment: config.server.env,
    nodeVersion: process.version
  });
  
  console.log('\n═══════════════════════════════════════');
  console.log('🐾 宠物管理 API 服务器');
  console.log('═══════════════════════════════════════');
  console.log(`📍 服务器地址: http://localhost:${PORT}`);
  console.log(`📚 API 文档: http://localhost:${PORT}/api/docs`);
  console.log(`🏥 健康检查: http://localhost:${PORT}/api/health`);
  console.log(`📊 系统信息: http://localhost:${PORT}/api/system/info`);
  console.log(`📈 统计数据: http://localhost:${PORT}/api/analytics/stats`);
  console.log(`🌍 环境: ${config.server.env}`);
  console.log('═══════════════════════════════════════\n');
});

module.exports = app;
