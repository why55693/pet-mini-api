const express = require('express');
const router = express.Router();
const db = require('../utils/database');
const { asyncHandler } = require('../middleware/errorHandler');

// 获取所有预约
router.get('/', asyncHandler(async (req, res) => {
  let appointments = db.findAll('appointments');

  // 支持按状态过滤
  if (req.query.status) {
    appointments = appointments.filter(a => a.status === req.query.status);
  }

  // 支持按用户ID过滤
  if (req.query.user_id) {
    appointments = appointments.filter(a => a.user_id === req.query.user_id);
  }

  // 支持按宠物ID过滤
  if (req.query.pet_id) {
    appointments = appointments.filter(a => a.pet_id === req.query.pet_id);
  }

  // 支持分页
  const limit = parseInt(req.query.limit) || 50;
  const offset = parseInt(req.query.offset) || 0;
  const paginated = appointments.slice(offset, offset + limit);

  res.json({
    success: true,
    data: paginated,
    count: appointments.length,
    limit,
    offset
  });
}));

// 获取特定预约
router.get('/:id', asyncHandler(async (req, res) => {
  const appointment = db.findById('appointments', req.params.id);
  if (!appointment) {
    return res.status(404).json({
      success: false,
      message: '预约不存在'
    });
  }
  res.json({
    success: true,
    data: appointment
  });
}));

// 创建新预约
router.post('/', asyncHandler(async (req, res) => {
  const { user_id, pet_id, service_id, appointment_date, notes } = req.body;

  if (!user_id || !pet_id || !service_id || !appointment_date) {
    return res.status(400).json({
      success: false,
      message: '必须提供用户ID、宠物ID、服务ID和预约时间'
    });
  }

  const appointment = db.create('appointments', {
    user_id,
    pet_id,
    service_id,
    appointment_date,
    status: 'pending', // pending, confirmed, completed, cancelled
    notes: notes || ''
  });

  res.status(201).json({
    success: true,
    message: '预约创建成功',
    data: appointment
  });
}));

// 更新预约
router.put('/:id', asyncHandler(async (req, res) => {
  const appointment = db.findById('appointments', req.params.id);
  if (!appointment) {
    return res.status(404).json({
      success: false,
      message: '预约不存在'
    });
  }

  const updatedAppointment = db.update('appointments', req.params.id, {
    appointment_date: req.body.appointment_date || appointment.appointment_date,
    status: req.body.status || appointment.status,
    notes: req.body.notes || appointment.notes
  });

  res.json({
    success: true,
    message: '预约更新成功',
    data: updatedAppointment
  });
}));

// 删除预约
router.delete('/:id', asyncHandler(async (req, res) => {
  const appointment = db.findById('appointments', req.params.id);
  if (!appointment) {
    return res.status(404).json({
      success: false,
      message: '预约不存在'
    });
  }

  db.delete('appointments', req.params.id);
  res.json({
    success: true,
    message: '预约删除成功',
    data: appointment
  });
}));

module.exports = router;
