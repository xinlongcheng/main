import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// 中间件
app.use(cors());
app.use(express.json());

// 路由导入
import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import testCaseRoutes from './routes/testCases.js';
import gameRoutes from './routes/game.js';
import adminRoutes from './routes/admin.js';

// 使用路由
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/testcases', testCaseRoutes);
app.use('/api/game', gameRoutes);
app.use('/api/admin', adminRoutes);

// 健康检查端点
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: '测试用例管理平台后端服务运行正常',
    timestamp: new Date().toISOString()
  });
});

// 连接数据库
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/testcase_platform')
  .then(() => {
    console.log('✅ 成功连接到MongoDB数据库');
  })
  .catch((error) => {
    console.error('❌ 数据库连接失败:', error);
  });

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 后端服务器运行在端口 ${PORT}`);
  console.log(`📊 健康检查: http://localhost:${PORT}/api/health`);
});

export default app;