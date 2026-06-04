const express = require('express');
const router = express.Router();
const ResponseHandler = require('../utils/response');
const { asyncHandler } = require('../middleware/errorHandler');
const logger = require('../utils/logger');
const config = require('../config');
const db = require('../utils/database');

// 健康检查
router.get('/health', asyncHandler(async (req, res) => {
  const health = {
    status: 'OK',
    timestamp: new Date().toISOString(),
    version: '2.0.0',
    uptime: process.uptime(),
    environment: config.server.env,
    database: {
      type: config.database.type,
      connected: true // 实际应该测试数据库连接
    },
    memory: {
      used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + 'MB',
      total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024) + 'MB'
    }
  };

  ResponseHandler.success(res, health, '系统运行正常');
}));

// API 文档
router.get('/docs', asyncHandler(async (req, res) => {
  const docs = {
    version: '2.0.0',
    title: '🐾 宠物管理 API',
    description: '完整的宠物管理系统 API',
    baseUrl: `http://localhost:${config.server.port}/api`,
    documentation: {
      auth: {
        register: {
          method: 'POST',
          path: '/auth/register',
          description: '用户注册',
          required: ['name', 'email', 'password', 'phone']
        },
        login: {
          method: 'POST',
          path: '/auth/login',
          description: '用户登录',
          required: ['email', 'password']
        },
        refresh: {
          method: 'POST',
          path: '/auth/refresh',
          description: '刷新 Token',
          required: ['token']
        }
      },
      pets: {
        list: { method: 'GET', path: '/pets', description: '获取所有宠物' },
        get: { method: 'GET', path: '/pets/:id', description: '获取单个宠物' },
        create: { method: 'POST', path: '/pets', description: '创建宠物' },
        update: { method: 'PUT', path: '/pets/:id', description: '更新宠物' },
        delete: { method: 'DELETE', path: '/pets/:id', description: '删除宠物' }
      },
      users: {
        list: { method: 'GET', path: '/users', description: '获取所有用户' },
        get: { method: 'GET', path: '/users/:id', description: '获取单个用户' },
        create: { method: 'POST', path: '/users', description: '创建用户' },
        update: { method: 'PUT', path: '/users/:id', description: '更新用户' },
        delete: { method: 'DELETE', path: '/users/:id', description: '删除用户' }
      },
      appointments: {
        list: { method: 'GET', path: '/appointments', description: '获取所有预约' },
        get: { method: 'GET', path: '/appointments/:id', description: '获取单个预约' },
        create: { method: 'POST', path: '/appointments', description: '创建预约' },
        update: { method: 'PUT', path: '/appointments/:id', description: '更新预约' },
        delete: { method: 'DELETE', path: '/appointments/:id', description: '删除预约' }
      },
      medicalRecords: {
        list: { method: 'GET', path: '/medical-records', description: '获取医疗记录' },
        get: { method: 'GET', path: '/medical-records/:id', description: '获取单个医疗记录' },
        create: { method: 'POST', path: '/medical-records', description: '创建医疗记录' },
        update: { method: 'PUT', path: '/medical-records/:id', description: '更新医疗记录' },
        delete: { method: 'DELETE', path: '/medical-records/:id', description: '删除医疗记录' }
      },
      services: {
        list: { method: 'GET', path: '/services', description: '获取所有服务' },
        get: { method: 'GET', path: '/services/:id', description: '获取单个服务' },
        create: { method: 'POST', path: '/services', description: '创建服务' },
        update: { method: 'PUT', path: '/services/:id', description: '更新服务' },
        delete: { method: 'DELETE', path: '/services/:id', description: '删除服务' }
      },
      analytics: {
        stats: { method: 'GET', path: '/analytics/stats', description: '获取整体统计' },
        petTypes: { method: 'GET', path: '/analytics/pets/types', description: '宠物类型统计' },
        ageDistribution: { method: 'GET', path: '/analytics/pets/age-distribution', description: '年龄分布' },
        revenue: { method: 'GET', path: '/analytics/revenue', description: '收入统计' }
      }
    },
    authentication: {
      type: 'Bearer Token',
      header: 'Authorization',
      format: 'Bearer <token>'
    },
    pagination: {
      defaultLimit: 10,
      maxLimit: 100,
      queryParams: ['page', 'limit']
    },
    errorCodes: {
      200: '成功',
      201: '创建成功',
      400: '请求参数错误',
      401: '未授权',
      404: '资源不存在',
      409: '资源冲突',
      429: '请求过于频繁',
      500: '服务器错误'
    }
  };

  ResponseHandler.success(res, docs, '获取 API 文档成功');
}));

// 获取系统信息
router.get('/info', asyncHandler(async (req, res) => {
  const info = {
    name: 'Pet Mini API',
    version: '2.0.0',
    description: '完整的宠物管理系统 API',
    author: 'why55693',
    license: 'MIT',
    repository: 'https://github.com/why55693/pet-mini-api',
    environment: config.server.env,
    nodeVersion: process.version,
    platform: process.platform,
    dependencies: {
      express: '^4.18.2',
      cors: '^2.8.5',
      'body-parser': '^1.20.2',
      dotenv: '^16.0.3'
    }
  };

  ResponseHandler.success(res, info, '获取系统信息成功');
}));

module.exports = router;
