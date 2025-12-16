# 测试用例管理平台

一个游戏化的测试用例管理平台，具有现代化的用户界面和丰富的交互功能。

## 功能特性

- ✅ 用户认证系统（邮箱注册、登录、忘记密码）
- ✅ 管理员可以创建其他用户账号
- ✅ 响应式设计，包含Header和Footer
- ✅ 游戏化界面设计
- ✅ 游戏交互功能（开始、重新启动、分数机制）
- ✅ 排行榜和得分记录系统
- ✅ 测试用例管理功能

## 技术栈

### 前端
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion (动画)
- React Router (路由)

### 后端
- Node.js
- Express.js
- MongoDB (数据库)
- JWT (身份验证)
- bcrypt (密码加密)

## 快速开始

1. 安装依赖：
```bash
npm run install-all
```

2. 启动开发服务器：
```bash
npm run dev
```

3. 访问应用：
- 前端：http://localhost:3000
- 后端：http://localhost:5000

## 项目结构

```
├── frontend/          # React前端应用
├── backend/           # Node.js后端API
├── package.json       # 根项目配置
└── README.md         # 项目说明
```