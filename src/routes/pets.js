const express = require('express');
const router = express.Router();
const db = require('../utils/database');
const { validatePet } = require('../utils/validators');
const { asyncHandler } = require('../middleware/errorHandler');

// 获取所有宠物
router.get('/', asyncHandler(async (req, res) => {
  const pets = db.findAll('pets');
  res.json({
    success: true,
    data: pets,
    count: pets.length
  });
}));

// 获取特定宠物
router.get('/:id', asyncHandler(async (req, res) => {
  const pet = db.findById('pets', req.params.id);
  if (!pet) {
    return res.status(404).json({
      success: false,
      message: '宠物不存在'
    });
  }
  res.json({
    success: true,
    data: pet
  });
}));

// 根据主人ID获取宠物
router.get('/owner/:owner_id', asyncHandler(async (req, res) => {
  const pets = db.find('pets', { owner_id: req.params.owner_id });
  res.json({
    success: true,
    data: pets,
    count: pets.length
  });
}));

// 创建新宠物
router.post('/', asyncHandler(async (req, res) => {
  const validation = validatePet(req.body);
  if (!validation.isValid) {
    return res.status(400).json({
      success: false,
      errors: validation.errors
    });
  }

  const pet = db.create('pets', {
    name: req.body.name,
    type: req.body.type,
    breed: req.body.breed || '',
    age: req.body.age || 0,
    owner_id: req.body.owner_id || 'unknown',
    description: req.body.description || ''
  });

  res.status(201).json({
    success: true,
    message: '宠物创建成功',
    data: pet
  });
}));

// 更新宠物信息
router.put('/:id', asyncHandler(async (req, res) => {
  const pet = db.findById('pets', req.params.id);
  if (!pet) {
    return res.status(404).json({
      success: false,
      message: '宠物不存在'
    });
  }

  const updatedPet = db.update('pets', req.params.id, {
    name: req.body.name || pet.name,
    type: req.body.type || pet.type,
    breed: req.body.breed || pet.breed,
    age: req.body.age !== undefined ? req.body.age : pet.age,
    description: req.body.description || pet.description
  });

  res.json({
    success: true,
    message: '宠物信息更新成功',
    data: updatedPet
  });
}));

// 删除宠物
router.delete('/:id', asyncHandler(async (req, res) => {
  const pet = db.findById('pets', req.params.id);
  if (!pet) {
    return res.status(404).json({
      success: false,
      message: '宠物不存在'
    });
  }

  db.delete('pets', req.params.id);
  res.json({
    success: true,
    message: '宠物删除成功',
    data: pet
  });
}));

module.exports = router;
