const express = require('express');
const router = express.Router();
const db = require('../utils/database');
const { validateMedicalRecord } = require('../utils/validators');
const { asyncHandler } = require('../middleware/errorHandler');

// 获取宠物的所有医疗记录
router.get('/pet/:pet_id', asyncHandler(async (req, res) => {
  const records = db.find('medicalRecords', { pet_id: req.params.pet_id });
  res.json({
    success: true,
    data: records,
    count: records.length
  });
}));

// 获取特定医疗记录
router.get('/:id', asyncHandler(async (req, res) => {
  const record = db.findById('medicalRecords', req.params.id);
  if (!record) {
    return res.status(404).json({
      success: false,
      message: '医疗记录不存在'
    });
  }
  res.json({
    success: true,
    data: record
  });
}));

// 创建新医疗记录
router.post('/', asyncHandler(async (req, res) => {
  const validation = validateMedicalRecord(req.body);
  if (!validation.isValid) {
    return res.status(400).json({
      success: false,
      errors: validation.errors
    });
  }

  const record = db.create('medicalRecords', {
    pet_id: req.body.pet_id,
    record_date: req.body.record_date,
    description: req.body.description,
    diagnosis: req.body.diagnosis || '',
    treatment: req.body.treatment || '',
    veterinarian: req.body.veterinarian || ''
  });

  res.status(201).json({
    success: true,
    message: '医疗记录创建成功',
    data: record
  });
}));

// 更新医疗记录
router.put('/:id', asyncHandler(async (req, res) => {
  const record = db.findById('medicalRecords', req.params.id);
  if (!record) {
    return res.status(404).json({
      success: false,
      message: '医疗记录不存在'
    });
  }

  const updatedRecord = db.update('medicalRecords', req.params.id, {
    record_date: req.body.record_date || record.record_date,
    description: req.body.description || record.description,
    diagnosis: req.body.diagnosis || record.diagnosis,
    treatment: req.body.treatment || record.treatment,
    veterinarian: req.body.veterinarian || record.veterinarian
  });

  res.json({
    success: true,
    message: '医疗记录更新成功',
    data: updatedRecord
  });
}));

// 删除医疗记录
router.delete('/:id', asyncHandler(async (req, res) => {
  const record = db.findById('medicalRecords', req.params.id);
  if (!record) {
    return res.status(404).json({
      success: false,
      message: '医疗记录不存在'
    });
  }

  db.delete('medicalRecords', req.params.id);
  res.json({
    success: true,
    message: '医疗记录删除成功',
    data: record
  });
}));

module.exports = router;
