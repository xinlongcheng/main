# 测试用例管理平台-商城化测试体验

一个电商化的测试用例管理平台，具有现代化的用户界面和丰富的电商交互功能。

## 功能特性

### 🔐 用户认证系统
- 用户注册、登录、忘记密码功能
- JWT令牌认证机制
- 安全的密码加密存储

### 👥 用户管理
- 管理员用户管理界面
- 用户角色权限控制
- 用户信息编辑和删除

### 📊 测试用例管理
- 测试用例的增删改查操作
- 多条件筛选和搜索功能
- 测试用例执行和结果记录
- 执行历史统计和成功率分析

### 🛒 电商化功能
- 商品浏览和搜索
- 购物车管理
- 订单处理流程
- 支付集成

### 🎨 现代化界面
- 响应式设计，支持多设备访问
- 美观的UI组件和动画效果
- 直观的用户交互体验

## 技术栈

### 前端
- **React 18** - 现代化前端框架
- **TypeScript** - 类型安全的JavaScript
- **Tailwind CSS** - 实用优先的CSS框架
- **React Router** - 客户端路由管理
- **Lucide React** - 精美的图标库

### 后端
- **Node.js** - JavaScript运行时环境
- **Express.js** - 轻量级Web框架
- **MongoDB** - NoSQL数据库
- **Mongoose** - MongoDB对象建模工具
- **JWT** - JSON Web Token认证

## 快速开始

### 环境要求
- Node.js 16+ 
- MongoDB 4.4+
- npm 或 yarn 包管理器

### 安装步骤

1. 克隆项目
```bash
git clone <repository-url>
cd test-case-platform
```

2. 安装依赖
```bash
npm run install:all
```

3. 配置环境变量
- 复制 `backend/.env.example` 为 `backend/.env`
- 配置数据库连接和其他环境变量

4. 启动开发服务器
```bash
npm run dev
```

5. 访问应用
- 前端: http://localhost:3000
- 后端API: http://localhost:5000
- 外网：https://test-case-backend.zeabur.app
- 部署在Zeabur

## 项目结构

```
test-case-platform/
├── frontend/                 # 前端React应用
│   ├── src/
│   │   ├── components/      # 可复用组件
│   │   ├── pages/           # 页面组件
│   │   ├── contexts/        # React Context
│   │   └── ...
│   └── package.json
├── backend/                 # 后端Node.js应用
│   ├── models/             # 数据模型
│   ├── routes/            # API路由
│   ├── middleware/        # 中间件
│   └── package.json
└── package.json           # 根目录配置
```

## 部署指南

详细部署说明请参考 [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)

## 贡献指南

欢迎提交Issue和Pull Request来改进这个项目。

## 许可证

MIT License
