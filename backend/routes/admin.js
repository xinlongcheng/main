import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import GameRecord from '../models/GameRecord.js';
import TestCase from '../models/TestCase.js';

const router = express.Router();

// 中间件：验证管理员权限
const requireAdmin = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
      return res.status(401).json({
        success: false,
        message: '未提供访问令牌'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);
    
    if (!user || user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: '需要管理员权限'
      });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: '令牌无效'
    });
  }
};

// 获取仪表板统计数据
router.get('/dashboard/stats', requireAdmin, async (req, res) => {
  try {
    const [
      totalUsers,
      totalTestCases,
      totalOrders,
      activeUsers,
      recentUsers
    ] = await Promise.all([
      User.countDocuments(),
      TestCase.countDocuments(),
      GameRecord.countDocuments({ type: 'purchase' }),
      User.countDocuments({ lastLogin: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } }),
      User.countDocuments({ createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } })
    ]);

    // 模拟收入数据（实际项目中应从订单系统获取）
    const revenue = totalOrders * 29.9; // 假设每个订单29.9元
    const growthRate = recentUsers > 0 ? Math.round(((recentUsers / totalUsers) * 100) * 10) / 10 : 0;

    res.json({
      success: true,
      data: {
        totalUsers,
        totalTestCases,
        totalOrders,
        activeUsers,
        revenue,
        growthRate
      }
    });

  } catch (error) {
    console.error('获取仪表板统计数据错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器错误，请稍后重试'
    });
  }
});

// 获取最近活动
router.get('/dashboard/activities', requireAdmin, async (req, res) => {
  try {
    const [recentUsers, recentTestCases, recentOrders] = await Promise.all([
      User.find().sort({ createdAt: -1 }).limit(5).select('username email createdAt'),
      TestCase.find().sort({ createdAt: -1 }).limit(5).select('title description createdAt').populate('createdBy', 'username'),
      GameRecord.find({ type: 'purchase' }).sort({ createdAt: -1 }).limit(5).select('gameName points createdAt').populate('userId', 'username')
    ]);

    const activities = [];

    // 用户注册活动
    recentUsers.forEach(user => {
      activities.push({
        id: user._id.toString(),
        type: 'user_registered',
        description: `新用户 ${user.username} 注册了账户`,
        timestamp: user.createdAt,
        user: {
          id: user._id.toString(),
          username: user.username,
          email: user.email
        }
      });
    });

    // 测试用例创建活动
    recentTestCases.forEach(testCase => {
      activities.push({
        id: testCase._id.toString(),
        type: 'testcase_created',
        description: `用户 ${testCase.createdBy?.username || '未知用户'} 创建了测试用例 "${testCase.title}"`,
        timestamp: testCase.createdAt,
        user: testCase.createdBy ? {
          id: testCase.createdBy._id.toString(),
          username: testCase.createdBy.username,
          email: testCase.createdBy.email
        } : undefined
      });
    });

    // 订单活动
    recentOrders.forEach(order => {
      activities.push({
        id: order._id.toString(),
        type: 'order_placed',
        description: `用户 ${order.userId?.username || '未知用户'} 购买了 "${order.gameName}"`,
        timestamp: order.createdAt,
        user: order.userId ? {
          id: order.userId._id.toString(),
          username: order.userId.username,
          email: order.userId.email
        } : undefined
      });
    });

    // 按时间排序
    activities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    // 取最近10个活动
    const recentActivities = activities.slice(0, 10);

    res.json({
      success: true,
      data: recentActivities
    });

  } catch (error) {
    console.error('获取最近活动错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器错误，请稍后重试'
    });
  }
});

// 删除用户（管理员）
router.delete('/users/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    
    // 不能删除自己
    if (id === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: '不能删除自己的账户'
      });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: '用户不存在'
      });
    }

    await User.findByIdAndDelete(id);

    res.json({
      success: true,
      message: '用户删除成功'
    });

  } catch (error) {
    console.error('删除用户错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器错误，请稍后重试'
    });
  }
});

// 更新用户角色
router.put('/users/:id/role', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!['user', 'admin', 'buyer'].includes(role)) { // 添加'buyer'角色
      return res.status(400).json({
        success: false,
        message: '角色类型无效'
      });
    }

    // 不能修改自己的角色
    if (id === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: '不能修改自己的角色'
      });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: '用户不存在'
      });
    }

    user.role = role;
    await user.save();

    res.json({
      success: true,
      message: '用户角色更新成功',
      user: {
        id: user._id,
        email: user.email,
        username: user.username,
        role: user.role
      }
    });

  } catch (error) {
    console.error('更新用户角色错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器错误，请稍后重试'
    });
  }
});

// 获取系统日志（简化版）
router.get('/system/logs', requireAdmin, async (req, res) => {
  try {
    // 模拟系统日志数据
    const logs = [
      {
        id: '1',
        level: 'info',
        message: '系统启动成功',
        timestamp: new Date().toISOString()
      },
      {
        id: '2',
        level: 'info',
        message: '数据库连接成功',
        timestamp: new Date(Date.now() - 300000).toISOString()
      },
      {
        id: '3',
        level: 'warning',
        message: '检测到异常登录尝试',
        timestamp: new Date(Date.now() - 600000).toISOString()
      }
    ];

    res.json({
      success: true,
      data: logs
    });

  } catch (error) {
    console.error('获取系统日志错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器错误，请稍后重试'
    });
  }
});

export default router;