import express from 'express'
import TestCase from '../models/TestCase.js'
import { requireAuth } from './game.js'

const router = express.Router()

// 获取测试用例列表
router.get('/', requireAuth, async (req, res) => {
  try {
    const { page = 1, limit = 10, search, category, priority, status, tags, assignedTo } = req.query
    
    let query = {}
    
    // 搜索过滤
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ]
    }
    
    // 分类过滤
    if (category && category !== 'all') {
      query.category = category
    }
    
    // 优先级过滤
    if (priority && priority !== 'all') {
      query.priority = priority
    }
    
    // 状态过滤
    if (status && status !== 'all') {
      query.status = status
    }
    
    // 标签过滤
    if (tags) {
      const tagArray = Array.isArray(tags) ? tags : [tags]
      query.tags = { $in: tagArray }
    }
    
    // 分配过滤
    if (assignedTo && assignedTo !== 'all') {
      if (assignedTo === '未分配') {
        query.assignedTo = { $exists: false }
      } else {
        query.assignedTo = assignedTo
      }
    }
    
    const testCases = await TestCase.find(query)
      .sort({ updatedAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec()
    
    const total = await TestCase.countDocuments(query)
    
    res.json({
      testCases,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    })
  } catch (error) {
    res.status(500).json({ message: '获取测试用例失败', error: error.message })
  }
})

// 创建测试用例
router.post('/', requireAuth, async (req, res) => {
  try {
    const { title, description, category, priority, status, steps, expectedResult, tags, assignedTo } = req.body
    
    // 验证必填字段
    if (!title || !description || !category || !priority || !steps || !expectedResult) {
      return res.status(400).json({ message: '请填写所有必填字段' })
    }
    
    const testCase = new TestCase({
      title,
      description,
      category,
      priority,
      status: status || 'draft',
      steps: Array.isArray(steps) ? steps : [steps],
      expectedResult,
      tags: Array.isArray(tags) ? tags : (tags ? [tags] : []),
      assignedTo,
      createdBy: req.user.username,
      createdAt: new Date(),
      updatedAt: new Date(),
      executionCount: 0,
      successRate: 0
    })
    
    await testCase.save()
    res.status(201).json({ message: '测试用例创建成功', testCase })
  } catch (error) {
    res.status(500).json({ message: '创建测试用例失败', error: error.message })
  }
})

// 获取单个测试用例
router.get('/:id', requireAuth, async (req, res) => {
  try {
    const testCase = await TestCase.findById(req.params.id)
    
    if (!testCase) {
      return res.status(404).json({ message: '测试用例不存在' })
    }
    
    res.json(testCase)
  } catch (error) {
    res.status(500).json({ message: '获取测试用例失败', error: error.message })
  }
})

// 更新测试用例
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const { title, description, category, priority, status, steps, expectedResult, tags, assignedTo } = req.body
    
    const testCase = await TestCase.findById(req.params.id)
    
    if (!testCase) {
      return res.status(404).json({ message: '测试用例不存在' })
    }
    
    // 检查权限（只有创建者或管理员可以修改）
    if (testCase.createdBy !== req.user.username && req.user.role !== 'admin') {
      return res.status(403).json({ message: '没有权限修改此测试用例' })
    }
    
    // 更新字段
    if (title) testCase.title = title
    if (description) testCase.description = description
    if (category) testCase.category = category
    if (priority) testCase.priority = priority
    if (status) testCase.status = status
    if (steps) testCase.steps = Array.isArray(steps) ? steps : [steps]
    if (expectedResult) testCase.expectedResult = expectedResult
    if (tags) testCase.tags = Array.isArray(tags) ? tags : [tags]
    if (assignedTo !== undefined) testCase.assignedTo = assignedTo
    
    testCase.updatedAt = new Date()
    
    await testCase.save()
    res.json({ message: '测试用例更新成功', testCase })
  } catch (error) {
    res.status(500).json({ message: '更新测试用例失败', error: error.message })
  }
})

// 删除测试用例
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const testCase = await TestCase.findById(req.params.id)
    
    if (!testCase) {
      return res.status(404).json({ message: '测试用例不存在' })
    }
    
    // 检查权限（只有创建者或管理员可以删除）
    if (testCase.createdBy !== req.user.username && req.user.role !== 'admin') {
      return res.status(403).json({ message: '没有权限删除此测试用例' })
    }
    
    await TestCase.findByIdAndDelete(req.params.id)
    res.json({ message: '测试用例删除成功' })
  } catch (error) {
    res.status(500).json({ message: '删除测试用例失败', error: error.message })
  }
})

// 提交测试用例执行结果
router.post('/:id/results', requireAuth, async (req, res) => {
  try {
    const { result, notes } = req.body
    
    // 验证结果类型
    const validResults = ['passed', 'failed', 'blocked', 'skipped']
    if (!validResults.includes(result)) {
      return res.status(400).json({ message: '无效的执行结果类型' })
    }
    
    const testCase = await TestCase.findById(req.params.id)
    
    if (!testCase) {
      return res.status(404).json({ message: '测试用例不存在' })
    }
    
    // 创建测试结果记录
    const testResult = {
      executedBy: req.user.username,
      result,
      notes: notes || '',
      executedAt: new Date()
    }
    
    // 更新测试用例的执行统计
    testCase.lastExecuted = new Date()
    testCase.executionCount = (testCase.executionCount || 0) + 1
    
    // 计算成功率
    const previousResults = testCase.testResults || []
    const totalResults = [...previousResults, testResult]
    const passedCount = totalResults.filter(r => r.result === 'passed').length
    testCase.successRate = Math.round((passedCount / totalResults.length) * 100)
    
    // 添加测试结果
    testCase.testResults = totalResults
    testCase.updatedAt = new Date()
    
    await testCase.save()
    
    res.status(201).json({ 
      message: '测试结果提交成功', 
      testResult,
      testCase: {
        id: testCase._id,
        title: testCase.title,
        executionCount: testCase.executionCount,
        successRate: testCase.successRate,
        lastExecuted: testCase.lastExecuted
      }
    })
  } catch (error) {
    res.status(500).json({ message: '提交测试结果失败', error: error.message })
  }
})

// 获取测试用例执行历史
router.get('/:id/results', requireAuth, async (req, res) => {
  try {
    const testCase = await TestCase.findById(req.params.id)
    
    if (!testCase) {
      return res.status(404).json({ message: '测试用例不存在' })
    }
    
    res.json({
      testResults: testCase.testResults || [],
      executionCount: testCase.executionCount || 0,
      successRate: testCase.successRate || 0
    })
  } catch (error) {
    res.status(500).json({ message: '获取测试结果失败', error: error.message })
  }
})

// 批量执行测试用例
router.post('/batch-execute', requireAuth, async (req, res) => {
  try {
    const { testCaseIds, result, notes } = req.body
    
    if (!Array.isArray(testCaseIds) || testCaseIds.length === 0) {
      return res.status(400).json({ message: '请选择要执行的测试用例' })
    }
    
    const validResults = ['passed', 'failed', 'blocked', 'skipped']
    if (!validResults.includes(result)) {
      return res.status(400).json({ message: '无效的执行结果类型' })
    }
    
    const executionResults = []
    
    for (const testCaseId of testCaseIds) {
      try {
        const testCase = await TestCase.findById(testCaseId)
        
        if (testCase) {
          // 创建测试结果记录
          const testResult = {
            executedBy: req.user.username,
            result,
            notes: notes || '',
            executedAt: new Date()
          }
          
          // 更新测试用例的执行统计
          testCase.lastExecuted = new Date()
          testCase.executionCount = (testCase.executionCount || 0) + 1
          
          // 计算成功率
          const previousResults = testCase.testResults || []
          const totalResults = [...previousResults, testResult]
          const passedCount = totalResults.filter(r => r.result === 'passed').length
          testCase.successRate = Math.round((passedCount / totalResults.length) * 100)
          
          // 添加测试结果
          testCase.testResults = totalResults
          testCase.updatedAt = new Date()
          
          await testCase.save()
          
          executionResults.push({
            testCaseId: testCase._id,
            title: testCase.title,
            status: 'success'
          })
        } else {
          executionResults.push({
            testCaseId,
            title: '未知测试用例',
            status: 'error',
            error: '测试用例不存在'
          })
        }
      } catch (error) {
        executionResults.push({
          testCaseId,
          title: '未知测试用例',
          status: 'error',
          error: error.message
        })
      }
    }
    
    res.json({
      message: '批量执行完成',
      total: testCaseIds.length,
      success: executionResults.filter(r => r.status === 'success').length,
      errors: executionResults.filter(r => r.status === 'error').length,
      results: executionResults
    })
  } catch (error) {
    res.status(500).json({ message: '批量执行失败', error: error.message })
  }
})

export default router