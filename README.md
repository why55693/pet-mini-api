# 🐾 宠物管理 API (Pet Mini API)

一个功能完整的宠物管理系统API，使用 Node.js 和 Express 框架构建。

## ✨ 功能特性

### 核心功能
- ✅ **用户管理** - 用户注册、登录���信息管理
- ✅ **宠物管理** - 创建、查询、更新、删除宠物信息
- ✅ **医疗记录** - 管理宠物医疗历史和健康记录
- ✅ **服务管理** - 定义和管理宠物服务
- ✅ **预约系统** - 创建和管理宠物服务预约
- ✅ **认证系统** - Token 认证、用户登录

### 高级特性
- 数据验证和错误处理
- 异步错误处理
- 日志记录
- 分页查询
- 灵活的数据查询

## 🚀 快速开始

### 1. 克隆仓库

```bash
git clone https://github.com/why55693/pet-mini-api.git
cd pet-mini-api
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

复制 `.env.example` 到 `.env`：

```bash
cp .env.example .env
```

### 4. 启动服务器

```bash
# 生产环境
npm start

# 开发环境（自动重启）
npm run dev
```

你会看到类似的输出：

```
🐾 Pet Mini API server running on port 3000
📚 Documentation available at http://localhost:3000/api/docs
🏥 Health check at http://localhost:3000/api/health
Environment: development
```

## 📚 API 文档

### 基础 URL
```
http://localhost:3000/api
```

### 1. 认证端点

#### 注册
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "张三",
  "email": "zhangsan@example.com",
  "password": "password123",
  "phone": "13800138000"
}
```

**响应:**
```json
{
  "success": true,
  "message": "注册成功",
  "data": {
    "user": {
      "id": "users-1",
      "name": "张三",
      "email": "zhangsan@example.com"
    },
    "token": "token_users-1_1234567890"
  }
}
```

#### 登录
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "zhangsan@example.com",
  "password": "password123"
}
```

#### 刷新 Token
```
POST /api/auth/refresh
Content-Type: application/json

{
  "token": "token_users-1_1234567890"
}
```

### 2. 用户端点

#### 获取所有用户
```
GET /api/users
```

#### 获取特定用户
```
GET /api/users/:id
```

#### 根据邮箱查询用户
```
GET /api/users/email/:email
```

#### 创建用户
```
POST /api/users
Content-Type: application/json

{
  "name": "李四",
  "email": "lisi@example.com",
  "phone": "13900139000",
  "address": "北京市朝阳区"
}
```

#### 更新用户
```
PUT /api/users/:id
Content-Type: application/json

{
  "name": "李四新名",
  "phone": "13911111111"
}
```

#### 删除用户
```
DELETE /api/users/:id
```

### 3. 宠物端点

#### 获取所有宠物
```
GET /api/pets
```

#### 获取特定宠物
```
GET /api/pets/:id
```

#### 根据主人获取宠物
```
GET /api/pets/owner/:owner_id
```

#### 创建宠物
```
POST /api/pets
Content-Type: application/json

{
  "name": "小白",
  "type": "狗",
  "breed": "拉布拉多",
  "age": 2,
  "owner_id": "users-1",
  "description": "活泼好动的小狗"
}
```

#### 更新宠物
```
PUT /api/pets/:id
Content-Type: application/json

{
  "age": 3,
  "description": "更新描述"
}
```

#### 删除宠物
```
DELETE /api/pets/:id
```

### 4. 医疗记录端点

#### 获取宠物医疗记录
```
GET /api/medical-records/pet/:pet_id
```

#### 获取特定记录
```
GET /api/medical-records/:id
```

#### 创建医疗记录
```
POST /api/medical-records
Content-Type: application/json

{
  "pet_id": "pets-1",
  "record_date": "2024-01-15",
  "description": "定期检查",
  "diagnosis": "健康状况良好",
  "treatment": "打疫苗",
  "veterinarian": "王医生"
}
```

#### 更新医疗记录
```
PUT /api/medical-records/:id
Content-Type: application/json

{
  "treatment": "继续观察"
}
```

#### 删除医疗记录
```
DELETE /api/medical-records/:id
```

### 5. 服务端点

#### 获取所有服务
```
GET /api/services
```

#### 获取特定服务
```
GET /api/services/:id
```

#### 创建服务
```
POST /api/services
Content-Type: application/json

{
  "name": "洗澡",
  "description": "宠物全身清洗和护理",
  "price": 150,
  "duration": 60
}
```

#### 更新服务
```
PUT /api/services/:id
Content-Type: application/json

{
  "price": 180
}
```

#### 删除服务
```
DELETE /api/services/:id
```

### 6. 预约端点

#### 获取所有预约
```
GET /api/appointments

# 支持过滤和分页
GET /api/appointments?status=pending&user_id=users-1&limit=10&offset=0
```

#### 获取特定预约
```
GET /api/appointments/:id
```

#### 创建预约
```
POST /api/appointments
Content-Type: application/json

{
  "user_id": "users-1",
  "pet_id": "pets-1",
  "service_id": "services-1",
  "appointment_date": "2024-02-01 14:00",
  "notes": "请提前10分钟到达"
}
```

#### 更新预约
```
PUT /api/appointments/:id
Content-Type: application/json

{
  "status": "confirmed",
  "appointment_date": "2024-02-01 15:00"
}
```

#### 删除预约
```
DELETE /api/appointments/:id
```

### 7. 系统端点

#### 健康检查
```
GET /api/health
```

**响应:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "version": "2.0.0"
}
```

#### API 文档
```
GET /api/docs
```

## 📁 项目结构

```
pet-mini-api/
├── src/
│   ├── index.js              # 应用入口
│   ├── middleware/
│   │   ├── errorHandler.js   # 错误处理中间件
│   │   └── auth.js           # 认证中间件
│   ├── routes/
│   │   ├── auth.js           # 认证路由
│   │   ├── users.js          # 用户路由
│   │   ├── pets.js           # 宠物路由
│   │   ├── medicalRecords.js # 医疗记录路由
│   │   ├── services.js       # 服务路由
│   │   └── appointments.js   # 预约路由
│   └── utils/
│       ├── database.js       # 数据库层（内存实现）
│       └── validators.js     # 数据验证工具
├── package.json              # 项目依赖配置
├── .env.example              # 环境变量示例
├── .gitignore               # Git 忽略文件
└── README.md                # 项目文档
```

## 🛠️ 依赖说明

### 主要依赖
- **express** - Web 框架
- **cors** - 跨域资源共享中间件
- **body-parser** - 请求体解析器
- **dotenv** - 环境变量管理

### 开发依赖
- **nodemon** - 开发时自动重启服务
- **jest** - 测试框架

## 💡 下一步改进方向

### 短期改进
1. **数据库集成**
   - 集成 MongoDB 或 PostgreSQL
   - 使用 Mongoose 或 Sequelize ORM

2. **安全性增强**
   - 实现 JWT 认证
   - 密码加密（bcrypt）
   - 请求速率限制

3. **测试覆盖**
   - 单元测试
   - 集成测试
   - API 测试

### 中期改进
1. **功能扩展**
   - 多文件上传（宠物照片）
   - 支付集成
   - 邮件通知

2. **性能优化**
   - 数据缓存（Redis）
   - API 限流
   - 查询优化

3. **API 增强**
   - GraphQL 支持
   - Swagger 文档
   - 版本管理

### 长期改进
1. **微服务架构**
   - 服务拆分
   - Docker 容器化
   - Kubernetes 部署

2. **监控和日志**
   - ELK Stack 日志系统
   - 性能监控
   - 错误追踪

## 📖 学习资源

- [Express.js 官方文档](https://expressjs.com/)
- [Node.js 官方文档](https://nodejs.org/)
- [RESTful API 设计指南](https://restfulapi.net/)
- [HTTP 状态码](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Status)

## 🤝 贡献

欢迎贡献！请按以下步骤操作：

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推���到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

## 📞 联系方式

- GitHub: [@why55693](https://github.com/why55693)
- 邮箱: your-email@example.com

## 🙏 致谢

感谢所有贡献者的支持！

---

⭐ 如果这个项目对你有帮助，请给个 Star！
