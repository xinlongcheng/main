import express from 'express';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import GameRecord from '../models/GameRecord.js';
import User from '../models/User.js';

const router = express.Router();

// 中间件：验证用户权限
export const requireAuth = async (req, res, next) => {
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
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: '用户不存在'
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

// 提交游戏记录
router.post('/record', requireAuth, [
  body('gameType').isIn(['test_case_review', 'bug_hunting', 'exploratory_testing']),
  body('score').isInt({ min: 0 }),
  body('level').optional().isInt({ min: 1 }),
  body('timeSpent').optional().isInt({ min: 0 }),
  body('accuracy').optional().isFloat({ min: 0, max: 100 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { gameType, score, level, timeSpent, accuracy, gameData, achievements } = req.body;

    const gameRecord = new GameRecord({
      userId: req.user._id,
      gameType,
      score,
      level: level || 1,
      timeSpent: timeSpent || 0,
      accuracy: accuracy || 0,
      gameData: gameData || {},
      achievements: achievements || []
    });

    await gameRecord.save();

    // 计算成就
    const achievementsEarned = await calculateAchievements(req.user._id, gameType, score);
    gameRecord.achievements.push(...achievementsEarned);
    await gameRecord.save();

    res.status(201).json({
      success: true,
      message: '游戏记录保存成功',
      gameRecord,
      achievements: achievementsEarned
    });

  } catch (error) {
    console.error('保存游戏记录错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器错误，请稍后重试'
    });
  }
});

// 获取排行榜
router.get('/leaderboard/:gameType', async (req, res) => {
  try {
    const { gameType } = req.params;
    const { period = 'all', limit = 10 } = req.query;

    // 验证游戏类型
    if (!['test_case_review', 'bug_hunting', 'exploratory_testing'].includes(gameType)) {
      return res.status(400).json({
        success: false,
        message: '无效的游戏类型'
      });
    }

    let dateFilter = {};
    const now = new Date();

    switch (period) {
      case 'daily':
        dateFilter.completedAt = {
          $gte: new Date(now.setHours(0, 0, 0, 0))
        };
        break;
      case 'weekly':
        const weekAgo = new Date(now.setDate(now.getDate() - 7));
        dateFilter.completedAt = { $gte: weekAgo };
        break;
      case 'monthly':
        const monthAgo = new Date(now.setMonth(now.getMonth() - 1));
        dateFilter.completedAt = { $gte: monthAgo };
        break;
      // 'all' 不添加时间过滤
    }

    const leaderboard = await GameRecord.aggregate([
      {
        $match: {
          gameType,
          ...dateFilter
        }
      },
      {
        $group: {
          _id: '$userId',
          totalScore: { $sum: '$score' },
          gamesPlayed: { $sum: 1 },
          bestScore: { $max: '$score' },
          avgAccuracy: { $avg: '$accuracy' },
          lastPlayed: { $max: '$completedAt' }
        }
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user'
        }
      },
      {
        $unwind: '$user'
      },
      {
        $project: {
          'user.password': 0,
          'user.__v': 0
        }
      },
      {
        $sort: { totalScore: -1 }
      },
      {
        $limit: parseInt(limit)
      }
    ]);

    res.json({
      success: true,
      gameType,
      period,
      leaderboard
    });

  } catch (error) {
    console.error('获取排行榜错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器错误，请稍后重试'
    });
  }
});

// 获取用户游戏统计
router.get('/stats', requireAuth, async (req, res) => {
  try {
    const userId = req.user._id;

    const stats = await GameRecord.aggregate([
      {
        $match: { userId }
      },
      {
        $group: {
          _id: '$gameType',
          totalScore: { $sum: '$score' },
          gamesPlayed: { $sum: 1 },
          bestScore: { $max: '$score' },
          avgAccuracy: { $avg: '$accuracy' },
          totalTimeSpent: { $sum: '$timeSpent' },
          achievementsCount: { $sum: { $size: '$achievements' } }
        }
      }
    ]);

    // 获取最近游戏记录
    const recentGames = await GameRecord.find({ userId })
      .sort({ completedAt: -1 })
      .limit(5);

    // 计算总体统计
    const overallStats = {
      totalGames: stats.reduce((sum, stat) => sum + stat.gamesPlayed, 0),
      totalScore: stats.reduce((sum, stat) => sum + stat.totalScore, 0),
      totalAchievements: stats.reduce((sum, stat) => sum + stat.achievementsCount, 0),
      totalTimeSpent: stats.reduce((sum, stat) => sum + stat.totalTimeSpent, 0)
    };

    res.json({
      success: true,
      stats: stats.reduce((acc, stat) => {
        acc[stat._id] = stat;
        return acc;
      }, {}),
      overallStats,
      recentGames
    });

  } catch (error) {
    console.error('获取游戏统计错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器错误，请稍后重试'
    });
  }
});

// 获取用户游戏历史
router.get('/history', requireAuth, async (req, res) => {
  try {
    const { page = 1, limit = 10, gameType } = req.query;
    
    const query = { userId: req.user._id };
    if (gameType) query.gameType = gameType;

    const history = await GameRecord.find(query)
      .sort({ completedAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await GameRecord.countDocuments(query);

    res.json({
      success: true,
      history,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('获取游戏历史错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器错误，请稍后重试'
    });
  }
});

// 成就计算函数
async function calculateAchievements(userId, gameType, score) {
  const achievements = [];
  const userRecords = await GameRecord.find({ userId, gameType });
  const totalGames = userRecords.length + 1; // 包括当前游戏
  const totalScore = userRecords.reduce((sum, record) => sum + record.score, 0) + score;

  // 基于分数的成就
  if (score >= 1000) {
    achievements.push({
      name: '千分达人',
      description: '单局游戏获得1000分以上'
    });
  }

  if (score >= 500) {
    achievements.push({
      name: '五百分高手',
      description: '单局游戏获得500分以上'
    });
  }

  // 基于游戏次数的成就
  if (totalGames >= 10) {
    achievements.push({
      name: '游戏达人',
      description: '完成10局游戏'
    });
  }

  if (totalGames >= 50) {
    achievements.push({
      name: '游戏大师',
      description: '完成50局游戏'
    });
  }

  // 基于总分的成就
  if (totalScore >= 5000) {
    achievements.push({
      name: '总分王者',
      description: '累计获得5000分'
    });
  }

  // 游戏类型特定成就
  if (gameType === 'test_case_review') {
    achievements.push({
      name: '测试专家',
      description: '完成测试用例审查游戏'
    });
  }

  if (gameType === 'bug_hunting') {
    achievements.push({
      name: '捉虫高手',
      description: '完成Bug寻找游戏'
    });
  }

  return achievements;
}

export default router;