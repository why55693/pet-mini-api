const express = require('express');
const router = express.Router();
const db = require('../utils/database');
const ResponseHandler = require('../utils/response');
const { asyncHandler } = require('../middleware/errorHandler');
const { getPaginationParams } = require('../utils/pagination');
const {
  getPetTypeStats,
  getAgeDistribution,
  getMedicalStats,
  getAppointmentStats,
  getRevenueStats
} = require('../utils/statistics');
const logger = require('../utils/logger');

// 获取仪表板统计数据
router.get('/stats', asyncHandler(async (req, res) => {
  try {
    const pets = db.findAll('pets');
    const appointments = db.findAll('appointments');
    const medicalRecords = db.findAll('medicalRecords');
    const services = db.findAll('services');
    const users = db.findAll('users');

    const stats = {
      overview: {
        totalPets: pets.length,
        totalUsers: users.length,
        totalAppointments: appointments.length,
        totalMedicalRecords: medicalRecords.length,
        totalServices: services.length
      },
      pets: {
        byType: getPetTypeStats(pets),
        ageDistribution: getAgeDistribution(pets)
      },
      appointments: getAppointmentStats(appointments),
      medical: getMedicalStats(medicalRecords),
      revenue: getRevenueStats(appointments, services),
      generatedAt: new Date().toISOString()
    };

    logger.info('Dashboard stats retrieved', { 
      totalPets: pets.length,
      totalAppointments: appointments.length 
    });

    ResponseHandler.success(res, stats, '获取统计数据成功');
  } catch (error) {
    logger.error('Error fetching dashboard stats', { error: error.message });
    throw error;
  }
}));

// 获取宠物类型统计
router.get('/pets/types', asyncHandler(async (req, res) => {
  const pets = db.findAll('pets');
  const stats = getPetTypeStats(pets);
  ResponseHandler.success(res, stats, '获取宠物类型统计成功');
}));

// 获取年龄分布
router.get('/pets/age-distribution', asyncHandler(async (req, res) => {
  const pets = db.findAll('pets');
  const stats = getAgeDistribution(pets);
  ResponseHandler.success(res, stats, '获取年龄分布成功');
}));

// 获取医疗记录统计
router.get('/medical/stats', asyncHandler(async (req, res) => {
  const records = db.findAll('medicalRecords');
  const stats = getMedicalStats(records);
  ResponseHandler.success(res, stats, '获取医疗记录统计成功');
}));

// 获取预约统计
router.get('/appointments/stats', asyncHandler(async (req, res) => {
  const appointments = db.findAll('appointments');
  const stats = getAppointmentStats(appointments);
  ResponseHandler.success(res, stats, '获取预约统计成功');
}));

// 获取收入统计
router.get('/revenue', asyncHandler(async (req, res) => {
  const appointments = db.findAll('appointments');
  const services = db.findAll('services');
  const stats = getRevenueStats(appointments, services);
  ResponseHandler.success(res, stats, '获取收入统计成功');
}));

// 获取最近的活动
router.get('/recent-activity', asyncHandler(async (req, res) => {
  const { page, limit } = getPaginationParams(req);
  const appointments = db.findAll('appointments');
  const records = db.findAll('medicalRecords');

  // 合并并排序
  const activities = [
    ...appointments.map(a => ({ type: 'appointment', ...a })),
    ...records.map(r => ({ type: 'medical', ...r }))
  ].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

  const offset = (page - 1) * limit;
  const paginatedActivities = activities.slice(offset, offset + limit);

  ResponseHandler.paginated(
    res,
    paginatedActivities,
    activities.length,
    page,
    limit,
    '获取最近活动成功'
  );
}));

module.exports = router;
