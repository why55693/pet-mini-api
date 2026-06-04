#!/usr/bin/env node

/**
 * CLI 工具 - 用于快速操作
 * 使用方法: node scripts/cli.js <command> [options]
 */

const db = require('../src/utils/database');
const { generateId } = require('../src/utils/helpers');

const commands = {
  // 创建测试数据
  seed: () => {
    console.log('🌱 创建测试数据...');

    // 创建用户
    const user1 = db.create('users', {
      name: '张三',
      email: 'zhangsan@example.com',
      phone: '13800138000',
      address: '北京市朝阳区'
    });
    console.log('✅ 创建用户: ' + user1.name);

    // 创建宠物
    const pet1 = db.create('pets', {
      name: '小白',
      type: '狗',
      breed: '拉布拉多',
      age: 2,
      owner_id: user1.id,
      description: '活泼好动的小狗'
    });
    console.log('✅ 创建宠物: ' + pet1.name);

    // 创建服务
    const service1 = db.create('services', {
      name: '洗澡',
      description: '宠物全身清洗和护理',
      price: 150,
      duration: 60
    });
    console.log('✅ 创建服务: ' + service1.name);

    // 创建医疗记录
    const medical1 = db.create('medicalRecords', {
      pet_id: pet1.id,
      record_date: new Date().toISOString().split('T')[0],
      description: '定期检查',
      diagnosis: '健康状况良好',
      treatment: '打疫苗',
      veterinarian: '王医生'
    });
    console.log('✅ 创建医疗记录');

    console.log('\n✨ 测试数据创建完成！');
  },

  // 清空所有数据
  clear: () => {
    console.log('⚠️  清空所有数据...');
    Object.keys(db.data).forEach(key => {
      db.data[key] = [];
    });
    console.log('✅ 数据已清空');
  },

  // 显示统计信息
  stats: () => {
    console.log('\n📊 数据统计:\n');
    Object.entries(db.data).forEach(([key, items]) => {
      console.log(`${key}: ${items.length} 条记录`);
    });
  },

  // 帮助信息
  help: () => {
    console.log('\n命令列表:\n');
    console.log('  seed    - 创建示例数据');
    console.log('  clear   - 清空所有数据');
    console.log('  stats   - 显示统计信息');
    console.log('  help    - 显示此帮助信息\n');
  }
};

const command = process.argv[2] || 'help';

if (commands[command]) {
  commands[command]();
} else {
  console.log(`❌ 未知命令: ${command}`);
  commands.help();
}
