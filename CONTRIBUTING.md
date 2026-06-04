# 项目贡献指南

感谢你对本项目的贡献！

## 🚀 快速开始

### 1. Fork 仓库
```bash
git clone https://github.com/why55693/pet-mini-api.git
cd pet-mini-api
```

### 2. 创建特性分支
```bash
git checkout -b feature/your-feature-name
```

### 3. 安装依赖
```bash
npm install
```

### 4. 创建测试数据
```bash
node scripts/cli.js seed
```

### 5. 启动开发服务器
```bash
npm run dev
```

## 📝 提交规范

### Commit 消息格式

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Type（类型）

- **feat**: 新功能
- **fix**: 错误修复
- **docs**: 文档修改
- **style**: 代码风格（不影响功能）
- **refactor**: 代码重构
- **perf**: 性能优化
- **test**: 测试相关
- **chore**: 构建、依赖或工具相关

### 示例

```
feat(pets): 添加宠物搜索功能

添加了按名称和类型搜索宠物的功能
- 实现了模糊搜索
- 添加了分页支持

Closes #123
```

## 🔍 代码审查清单

提交 PR 前请检查：

- [ ] 代码遵循项目风格指南
- [ ] 添加了适当的测试
- [ ] 所有测试通过
- [ ] 添加了文档或更新了现有文档
- [ ] 提交消息清晰且遵循规范
- [ ] 没有添加不必要的依赖
- [ ] 性能没有下降

## 📂 项目结构规范

```
src/
├── config/          # 配置文件
├── middleware/      # 中间件
├── routes/          # API 路由
├── utils/           # 工具函数
└── index.js         # 应用入口

scripts/            # 脚本文件
test/               # 测试文件
```

## 💡 开发建议

### 添加新的 API 端点

1. 在 `src/routes/` 中创建新的路由文件
2. 在 `src/index.js` 中注册路由
3. 添加相应的测试
4. 更新 API 文档
5. 在 `CHANGELOG.md` 中记录变更

### 添加新的中间件

1. 在 `src/middleware/` 中创建文件
2. 遵循中间件命名规范
3. 添加注释说明功能
4. 在需要的地方注册中间件

### 添加新的工具函数

1. 在 `src/utils/` 中添加或修改文件
2. 导出函数
3. 在其他地方导入使用
4. 添加注释和示例

## 🐛 报告 Bug

提交 Issue 时请包含：

- 清晰的标题
- 详细的问题描述
- 重现步骤
- 期望的行为
- 实际的行为
- 系统信息（Node.js 版本等）
- 相关的代码片段或截图

## ✨ 功能建议

提交功能建议时请包含：

- 清晰的标题
- 功能的详细描述
- 使用场景
- 可能的实现方案
- 相关的参考或资源

## 📞 联系方式

- GitHub Issues: 用于报告 Bug 和功能建议
- GitHub Discussions: 用于一般性讨论
- Email: your-email@example.com

## 📄 许可证

本项目采用 MIT 许可证。提交 PR 即表示你同意在 MIT 许可证下发布你的贡献。

---

感谢你的贡献！🎉
