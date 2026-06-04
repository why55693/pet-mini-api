const express = require('express');
const router = express.Router();
const db = require('../utils/database');
const { validateUser } = require('../utils/validators');
const { asyncHandler } = require('../middleware/errorHandler');

// 获取所有用户
router.get('/', asyncHandler(async (req, res) => {
  const users = db.findAll('users');
  res.json({
    success: true,
    data: users,
    count: users.length
  });
}));

// 获取特定用户
router.get('/:id', asyncHandler(async (req, res) => {
  const user = db.findById('users', req.params.id);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: '用户不存在'
    });
  }
  res.json({
    success: true,
    data: user
  });
}));

// 根据邮箱查找用户
router.get('/email/:email', asyncHandler(async (req, res) => {
  const users = db.find('users', { email: req.params.email });
  if (users.length === 0) {
    return res.status(404).json({
      success: false,
      message: '用户不存在'
    });
  }
  res.json({
    success: true,
    data: users[0]
  });
}));

// 创建新用户
router.post('/', asyncHandler(async (req, res) => {
  const validation = validateUser(req.body);
  if (!validation.isValid) {
    return res.status(400).json({
      success: false,
      errors: validation.errors
    });
  }

  // 检查邮箱是否已存在
  const existingUser = db.find('users', { email: req.body.email });
  if (existingUser.length > 0) {
    return res.status(400).json({
      success: false,
      message: '邮箱已被注册'
    });
  }

  const user = db.create('users', {
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    address: req.body.address || ''
  });

  res.status(201).json({
    success: true,
    message: '用户创建成功',
    data: user
  });
}));

// 更新用户信息
router.put('/:id', asyncHandler(async (req, res) => {
  const user = db.findById('users', req.params.id);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: '用户不存在'
    });
  }

  const updatedUser = db.update('users', req.params.id, {
    name: req.body.name || user.name,
    email: req.body.email || user.email,
    phone: req.body.phone || user.phone,
    address: req.body.address || user.address
  });

  res.json({
    success: true,
    message: '用户信息更新成功',
    data: updatedUser
  });
}));

// 删除用户
router.delete('/:id', asyncHandler(async (req, res) => {
  const user = db.findById('users', req.params.id);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: '用户不存在'
    });
  }

  db.delete('users', req.params.id);
  res.json({
    success: true,
    message: '用户删除成功',
    data: user
  });
}));

module.exports = router;
