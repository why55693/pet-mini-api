const jwt = require('jsonwebtoken');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

class AuthService {
  // 生成 JWT token
  static generateToken(userId, userEmail) {
    return jwt.sign(
      { userId, email: userEmail },
      JWT_SECRET,
      { expiresIn: '24h' }
    );
  }

  // 验证 JWT token
  static verifyToken(token) {
    try {
      return jwt.verify(token, JWT_SECRET);
    } catch (error) {
      throw new Error('Invalid token');
    }
  }

  // 生成刷新令牌
  static generateRefreshToken(userId) {
    return jwt.sign(
      { userId },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
  }

  // 验证密码（示例）
  static validatePassword(password) {
    if (!password || password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }
    return true;
  }
}

module.exports = AuthService;
