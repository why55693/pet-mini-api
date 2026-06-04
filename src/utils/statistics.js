// 常见的统计和分析函数

// 获取宠物类型统计
const getPetTypeStats = (pets) => {
  const stats = {};
  pets.forEach(pet => {
    stats[pet.type] = (stats[pet.type] || 0) + 1;
  });
  return stats;
};

// 获取年龄分布
const getAgeDistribution = (pets) => {
  const distribution = {
    '0-2': 0,
    '3-5': 0,
    '6-10': 0,
    '10+': 0
  };

  pets.forEach(pet => {
    const age = pet.age || 0;
    if (age <= 2) distribution['0-2']++;
    else if (age <= 5) distribution['3-5']++;
    else if (age <= 10) distribution['6-10']++;
    else distribution['10+']++;
  });

  return distribution;
};

// 获取医疗记录统计
const getMedicalStats = (records) => {
  return {
    total: records.length,
    recent7Days: records.filter(r => {
      const date = new Date(r.created_at);
      const diff = Date.now() - date.getTime();
      return diff <= 7 * 24 * 60 * 60 * 1000;
    }).length,
    recent30Days: records.filter(r => {
      const date = new Date(r.created_at);
      const diff = Date.now() - date.getTime();
      return diff <= 30 * 24 * 60 * 60 * 1000;
    }).length
  };
};

// 获取预约统计
const getAppointmentStats = (appointments) => {
  return {
    total: appointments.length,
    pending: appointments.filter(a => a.status === 'pending').length,
    confirmed: appointments.filter(a => a.status === 'confirmed').length,
    completed: appointments.filter(a => a.status === 'completed').length,
    cancelled: appointments.filter(a => a.status === 'cancelled').length
  };
};

// 获取收入统计
const getRevenueStats = (appointments, services) => {
  let totalRevenue = 0;
  let completedAppointments = 0;

  appointments.forEach(apt => {
    if (apt.status === 'completed') {
      const service = services.find(s => s.id === apt.service_id);
      if (service) {
        totalRevenue += service.price;
        completedAppointments++;
      }
    }
  });

  return {
    totalRevenue,
    completedAppointments,
    averageRevenue: completedAppointments > 0 ? totalRevenue / completedAppointments : 0
  };
};

module.exports = {
  getPetTypeStats,
  getAgeDistribution,
  getMedicalStats,
  getAppointmentStats,
  getRevenueStats
};
