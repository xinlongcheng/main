import mongoose from 'mongoose'

const testCaseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  steps: [{
    type: String,
    required: true
  }],
  expectedResult: {
    type: String,
    required: true
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['draft', 'active', 'completed', 'archived'],
    default: 'draft'
  },
  category: {
    type: String,
    required: true
  },
  tags: [{
    type: String
  }],
  createdBy: {
    type: String,
    required: true
  },
  assignedTo: {
    type: String
  },
  executionCount: {
    type: Number,
    default: 0
  },
  successRate: {
    type: Number,
    default: 0
  },
  lastExecuted: {
    type: Date
  },
  testResults: [{
    executedBy: {
      type: String,
      required: true
    },
    result: {
      type: String,
      enum: ['passed', 'failed', 'blocked', 'skipped'],
      required: true
    },
    notes: String,
    executedAt: {
      type: Date,
      default: Date.now
    }
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
})

// 更新时自动更新updatedAt字段
testCaseSchema.pre('save', function(next) {
  this.updatedAt = Date.now()
  next()
})

export default mongoose.model('TestCase', testCaseSchema)