const express = require('express');
const router = express.Router();
const db = require('../utils/database');
const { asyncHandler } = require('../middleware/errorHandler');

// 注册
router.post('/register', asyncHandler(async (req, res) => {
  const { name, email, password, phone } = req.body;

  if (!name || !email || !password || !phone) {
    return res.status(400).json({
      success: false,
      message: '必须提供名字、邮箱、密码和电话'
    });
  }

  // 检查邮箱是否已存在
  const existingUser = db.find('users', { email });
  if (existingUser.length > 0) {
    return res.status(400).json({
      success: false,
      message: '邮箱已被注册'
    });
  }

  // 创建用户
  const user = db.create('users', {
    name,
    email,
    phone,
    password_hash: Buffer.from(password).toString('base64') // 简单的密码编码（实际应该用bcrypt）
  });

  // 生成token（简单实现）
  const token = `token_${user.id}_${Date.now()}`;
  db.create('auth', {
    user_id: user.id,
    token,
    expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000) // 24小时后过期
  });

  res.status(201).json({
    success: true,
    message: '注册成功',
    data: {
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      },
      token
    }
  });
}));

// 登录
router.post('/login', asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: '邮箱和密码不能为空'
    });
  }

  // 查找用户
  const users = db.find('users', { email });
  if (users.length === 0) {
    return res.status(401).json({
      success: false,
      message: '邮箱或密码错误'
    });
  }

  const user = users[0];
  const passwordHash = Buffer.from(password).toString('base64');

  if (user.password_hash !== passwordHash) {
    return res.status(401).json({
      success: false,
      message: '邮箱或密码错误'
    });
  }

  // 生成token
  const token = `token_${user.id}_${Date.now()}`;
  db.create('auth', {
    user_id: user.id,
    token,
    expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000)
  });

  res.json({
    success: true,
    message: '登录成功',
    data: {
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      },
      token
    }
  });
}));

// 刷新token
router.post('/refresh', asyncHandler(async (req, res) => {
  const { token } = req.body;

  if (!token) {
    return res.status(400).json({
      success: false,
      message: 'Token不能为空'
    });
  }

  // 查找token
  const authRecords = db.find('auth', { token });
  if (authRecords.length === 0) {
    return res.status(401).json({
      success: false,
      message: 'Invalid token'
    });
  }

  const authRecord = authRecords[0];
  const user = db.findById('users', authRecord.user_id);

  // 生成新token
  const newToken = `token_${user.id}_${Date.now()}`;
  db.create('auth', {
    user_id: user.id,
    token: newToken,
    expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000)
  });

  res.json({
    success: true,
    message: 'Token刷新成功',
    data: {
      token: newToken
    }
  });
}));

module.exports = router;
