// 简单的内存数据库（开发用）
// 在生产环境中应使用真实的数据库如 MongoDB 或 PostgreSQL

class SimpleDatabase {
  constructor() {
    this.data = {
      pets: [],
      users: [],
      medicalRecords: [],
      services: [],
      appointments: [],
      auth: []
    };
    this.idCounters = {
      pets: 1,
      users: 1,
      medicalRecords: 1,
      services: 1,
      appointments: 1
    };
  }

  // 生成唯一ID
  generateId(collection) {
    return `${collection}-${this.idCounters[collection]++}`;
  }

  // 创建数据
  create(collection, data) {
    if (!this.data[collection]) {
      throw new Error(`集合 ${collection} 不存在`);
    }
    const id = this.generateId(collection);
    const record = { id, ...data, created_at: new Date(), updated_at: new Date() };
    this.data[collection].push(record);
    return record;
  }

  // 读取所有数据
  findAll(collection) {
    return this.data[collection] || [];
  }

  // 根据ID查找
  findById(collection, id) {
    return this.data[collection]?.find(item => item.id === id);
  }

  // 根据条件查找
  find(collection, condition) {
    return this.data[collection]?.filter(item => {
      for (const key in condition) {
        if (item[key] !== condition[key]) return false;
      }
      return true;
    });
  }

  // 更新数据
  update(collection, id, updateData) {
    const index = this.data[collection]?.findIndex(item => item.id === id);
    if (index === -1) return null;
    this.data[collection][index] = {
      ...this.data[collection][index],
      ...updateData,
      updated_at: new Date()
    };
    return this.data[collection][index];
  }

  // 删除数据
  delete(collection, id) {
    const index = this.data[collection]?.findIndex(item => item.id === id);
    if (index === -1) return null;
    const deleted = this.data[collection][index];
    this.data[collection].splice(index, 1);
    return deleted;
  }
}

// 创建全局数据库实例
const db = new SimpleDatabase();

module.exports = db;
