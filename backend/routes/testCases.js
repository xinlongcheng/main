import express from 'express';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import TestCase from '../models/TestCase.js';
import User from '../models/User.js';

const router = express.Router();

// 中间件：验证用户权限
const requireAuth = async (req, res, next) => {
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

// 获取测试用例列表
router.get('/', requireAuth, async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      search = '',
      category = '',
      status = '',
      priority = ''
    } = req.query;
    
    const query = {};
    
    // 搜索条件
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }
    
    if (category) query.category = category;
    if (status) query.status = status;
    if (priority) query.priority = priority;

    const testCases = await TestCase.find(query)
      .populate('createdBy', 'username email')
      .populate('assignedTo', 'username email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await TestCase.countDocuments(query);

    res.json({
      success: true,
      testCases,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('获取测试用例错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器错误，请稍后重试'
    });
  }
});

// 创建测试用例
router.post('/', requireAuth, [
  body('title').trim().isLength({ min: 1 }),
  body('description').trim().isLength({ min: 1 }),
  body('category').trim().isLength({ min: 1 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { title, description, steps, priority, category, tags, estimatedTime } = req.body;

    const testCase = new TestCase({
      title,
      description,
      steps: steps || [],
      priority: priority || 'medium',
      category,
      tags: tags || [],
      estimatedTime: estimatedTime || 0,
      createdBy: req.user._id
    });

    await testCase.save();
    await testCase.populate('createdBy', 'username email');

    res.status(201).json({
      success: true,
      message: '测试用例创建成功',
      testCase
    });

  } catch (error) {
    console.error('创建测试用例错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器错误，请稍后重试'
    });
  }
});

// 获取单个测试用例
router.get('/:id', requireAuth, async (req, res) => {
  try {
    const testCase = await TestCase.findById(req.params.id)
      .populate('createdBy', 'username email')
      .populate('assignedTo', 'username email')
      .populate('testResults.executedBy', 'username email');

    if (!testCase) {
      return res.status(404).json({
        success: false,
        message: '测试用例不存在'
      });
    }

    res.json({
      success: true,
      testCase
    });

  } catch (error) {
    console.error('获取测试用例错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器错误，请稍后重试'
    });
  }
});

// 更新测试用例
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const testCase = await TestCase.findById(req.params.id);

    if (!testCase) {
      return res.status(404).json({
        success: false,
        message: '测试用例不存在'
      });
    }

    // 检查权限：只有创建者或管理员可以修改
    if (testCase.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: '没有权限修改此测试用例'
      });
    }

    const updates = req.body;
    Object.keys(updates).forEach(key => {
      if (key !== '_id' && key !== 'createdBy') {
        testCase[key] = updates[key];
      }
    });

    await testCase.save();
    await testCase.populate('createdBy', 'username email');
    await testCase.populate('assignedTo', 'username email');

    res.json({
      success: true,
      message: '测试用例更新成功',
      testCase
    });

  } catch (error) {
    console.error('更新测试用例错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器错误，请稍后重试'
    });
  }
});

// 删除测试用例
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const testCase = await TestCase.findById(req.params.id);

    if (!testCase) {
      return res.status(404).json({
        success: false,
        message: '测试用例不存在'
      });
    }

    // 检查权限：只有创建者或管理员可以删除
    if (testCase.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: '没有权限删除此测试用例'
      });
    }

    await TestCase.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: '测试用例删除成功'
    });

  } catch (error) {
    console.error('删除测试用例错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器错误，请稍后重试'
    });
  }
});

// 记录测试结果
router.post('/:id/results', requireAuth, [
  body('result').isIn(['passed', 'failed', 'blocked', 'skipped'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const testCase = await TestCase.findById(req.params.id);

    if (!testCase) {
      return res.status(404).json({
        success: false,
        message: '测试用例不存在'
      });
    }

    const { result, notes, attachments, actualTime } = req.body;

    testCase.testResults.push({
      executedBy: req.user._id,
      result,
      notes,
      attachments: attachments || [],
      executedAt: new Date()
    });

    if (actualTime) {
      testCase.actualTime = actualTime;
    }

    await testCase.save();
    await testCase.populate('testResults.executedBy', 'username email');

    res.json({
      success: true,
      message: '测试结果记录成功',
      testCase
    });

  } catch (error) {
    console.error('记录测试结果错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器错误，请稍后重试'
    });
  }
});

export default router;