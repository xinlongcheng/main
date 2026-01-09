import mongoose from 'mongoose'
import dotenv from 'dotenv'
import TestCase from '../models/TestCase.js'

dotenv.config()

const initTestCases = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/testcase_platform')
    console.log('✅ 成功连接到MongoDB数据库')

    // 检查是否已有测试用例数据
    const existingCount = await TestCase.countDocuments()
    if (existingCount > 0) {
      console.log(`📊 数据库中已有 ${existingCount} 条测试用例数据，跳过初始化`)
      await mongoose.disconnect()
      return
    }

    // 创建测试用例数据
    const testCases = [
      {
        title: '用户登录功能测试',
        description: '验证用户能够成功登录系统',
        category: '认证授权',
        priority: 'high',
        status: 'active',
        steps: [
          '打开登录页面',
          '输入有效用户名和密码',
          '点击登录按钮',
          '验证跳转到首页'
        ],
        expectedResult: '用户成功登录并跳转到首页',
        tags: ['登录', '认证', 'UI'],
        createdBy: '管理员',
        assignedTo: '测试员A',
        executionCount: 15,
        successRate: 93,
        lastExecuted: new Date('2024-01-25'),
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-20')
      },
      {
        title: '用户注册流程验证',
        description: '验证新用户注册流程的完整性',
        category: '用户管理',
        priority: 'high',
        status: 'active',
        steps: [
          '访问注册页面',
          '填写所有必填字段',
          '提交注册表单',
          '验证邮箱确认链接'
        ],
        expectedResult: '用户成功注册并收到确认邮件',
        tags: ['注册', '用户', '邮件'],
        createdBy: '管理员',
        assignedTo: '测试员B',
        executionCount: 12,
        successRate: 92,
        lastExecuted: new Date('2024-01-24'),
        createdAt: new Date('2024-01-10'),
        updatedAt: new Date('2024-01-18')
      },
      {
        title: '密码重置功能测试',
        description: '验证用户忘记密码时的重置流程',
        category: '认证授权',
        priority: 'medium',
        status: 'completed',
        steps: [
          '点击"忘记密码"链接',
          '输入注册邮箱',
          '点击发送重置链接',
          '验证重置邮件内容'
        ],
        expectedResult: '用户收到密码重置邮件并能成功重置密码',
        tags: ['密码', '重置', '邮件'],
        createdBy: '测试员C',
        assignedTo: '测试员A',
        executionCount: 8,
        successRate: 100,
        lastExecuted: new Date('2024-01-23'),
        createdAt: new Date('2024-01-05'),
        updatedAt: new Date('2024-01-22')
      },
      {
        title: '商城订单计算验证',
        description: '验证下单过程中的订单数量',
        category: '订单逻辑',
        priority: 'critical',
        status: 'active',
        steps: [
          '开始下单',
          '完成测试用例',
          '验证订单数量',
          '检查排行榜更新'
        ],
        expectedResult: '分数计算准确，排行榜正确更新',
        tags: ['订单', '分数', '逻辑'],
        createdBy: '开发员A',
        executionCount: 0,
        successRate: 0,
        createdAt: new Date('2024-01-12'),
        updatedAt: new Date('2024-01-21')
      },
      {
        title: '响应式布局测试',
        description: '验证网站在不同设备上的显示效果',
        category: 'UI/UX',
        priority: 'medium',
        status: 'draft',
        steps: [
          '在桌面设备上测试',
          '在平板设备上测试',
          '在手机设备上测试',
          '验证布局适配性'
        ],
        expectedResult: '网站在所有设备上正常显示',
        tags: ['响应式', 'UI', '移动端'],
        createdBy: '设计师A',
        executionCount: 0,
        successRate: 0,
        createdAt: new Date('2024-01-08'),
        updatedAt: new Date('2024-01-08')
      }
    ]

    // 插入测试用例数据
    await TestCase.insertMany(testCases)
    console.log('✅ 成功创建 5 条测试用例数据')

    await mongoose.disconnect()
    console.log('✅ 数据库连接已关闭')
  } catch (error) {
    console.error('❌ 初始化测试用例数据失败:', error)
    process.exit(1)
  }
}

initTestCases()