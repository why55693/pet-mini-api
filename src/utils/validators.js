// 数据验证工具
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePet = (pet) => {
  const errors = [];
  
  if (!pet.name || pet.name.trim() === '') {
    errors.push('宠物名称不能为空');
  }
  
  if (!pet.type || pet.type.trim() === '') {
    errors.push('宠物类型不能为空');
  }
  
  if (pet.age && (isNaN(pet.age) || pet.age < 0)) {
    errors.push('宠物年龄必须是非负数');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

const validateUser = (user) => {
  const errors = [];
  
  if (!user.name || user.name.trim() === '') {
    errors.push('用户名不能为空');
  }
  
  if (!user.email || !validateEmail(user.email)) {
    errors.push('邮箱格式不正确');
  }
  
  if (!user.phone || user.phone.trim() === '') {
    errors.push('电话号码不能为空');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

const validateMedicalRecord = (record) => {
  const errors = [];
  
  if (!record.pet_id || record.pet_id.trim() === '') {
    errors.push('宠物ID不能为空');
  }
  
  if (!record.record_date || record.record_date.trim() === '') {
    errors.push('记录日期不能为空');
  }
  
  if (!record.description || record.description.trim() === '') {
    errors.push('记录描述不能为空');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

module.exports = {
  validateEmail,
  validatePet,
  validateUser,
  validateMedicalRecord
};
