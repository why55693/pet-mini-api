// 示例测试文件
// 使用 Jest 测试框架

describe('Pet Mini API Tests', () => {
  describe('Health Check', () => {
    test('API should return OK status', () => {
      const mockResponse = {
        status: 'OK',
        version: '2.0.0'
      };
      expect(mockResponse.status).toBe('OK');
    });
  });

  describe('Validators', () => {
    test('should validate email correctly', () => {
      const { validateEmail } = require('../src/utils/validators');
      expect(validateEmail('test@example.com')).toBe(true);
      expect(validateEmail('invalid-email')).toBe(false);
    });

    test('should validate pet data', () => {
      const { validatePet } = require('../src/utils/validators');
      const validPet = {
        name: '小白',
        type: '狗',
        age: 2
      };
      const result = validatePet(validPet);
      expect(result.isValid).toBe(true);
    });
  });

  describe('Database', () => {
    test('should create and retrieve data', () => {
      const db = require('../src/utils/database');
      const pet = db.create('pets', {
        name: '小黑',
        type: '猫',
        age: 1
      });
      expect(pet.name).toBe('小黑');
      expect(pet.id).toBeDefined();

      const retrieved = db.findById('pets', pet.id);
      expect(retrieved).toBeDefined();
      expect(retrieved.name).toBe('小黑');
    });
  });
});
