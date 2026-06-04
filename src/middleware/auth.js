// 认证中间件
const authMiddleware = (req, res, next) => {
  // 获取token
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({
      success: false,
      message: '缺少认证令牌'
    });
  }
  
  // 简单的token验证（实际应用中应使用JWT）
  if (token === 'invalid') {
    return res.status(401).json({
      success: false,
      message: '无效的认证令牌'
    });
  }
  
  // 将token信息存储在请求对象中
  req.user = { token };
  next();
};

module.exports = { authMiddleware };
