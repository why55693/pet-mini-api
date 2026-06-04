const express = require('express');
const router = express.Router();
const db = require('../utils/database');
const { asyncHandler } = require('../middleware/errorHandler');

// 获取所有服务
router.get('/', asyncHandler(async (req, res) => {
  const services = db.findAll('services');
  res.json({
    success: true,
    data: services,
    count: services.length
  });
}));

// 获取特定服务
router.get('/:id', asyncHandler(async (req, res) => {
  const service = db.findById('services', req.params.id);
  if (!service) {
    return res.status(404).json({
      success: false,
      message: '服务不存在'
    });
  }
  res.json({
    success: true,
    data: service
  });
}));

// 创建新服务
router.post('/', asyncHandler(async (req, res) => {
  const { name, description, price, duration } = req.body;

  if (!name || !price) {
    return res.status(400).json({
      success: false,
      message: '服务名称和价格不能为空'
    });
  }

  const service = db.create('services', {
    name,
    description: description || '',
    price,
    duration: duration || 0
  });

  res.status(201).json({
    success: true,
    message: '服务创建成功',
    data: service
  });
}));

// 更新服务
router.put('/:id', asyncHandler(async (req, res) => {
  const service = db.findById('services', req.params.id);
  if (!service) {
    return res.status(404).json({
      success: false,
      message: '服务不存在'
    });
  }

  const updatedService = db.update('services', req.params.id, {
    name: req.body.name || service.name,
    description: req.body.description || service.description,
    price: req.body.price !== undefined ? req.body.price : service.price,
    duration: req.body.duration !== undefined ? req.body.duration : service.duration
  });

  res.json({
    success: true,
    message: '服务更新成功',
    data: updatedService
  });
}));

// 删除服务
router.delete('/:id', asyncHandler(async (req, res) => {
  const service = db.findById('services', req.params.id);
  if (!service) {
    return res.status(404).json({
      success: false,
      message: '服务不存在'
    });
  }

  db.delete('services', req.params.id);
  res.json({
    success: true,
    message: '服务删除成功',
    data: service
  });
}));

module.exports = router;
