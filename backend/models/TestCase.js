import mongoose from 'mongoose';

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
    step: {
      type: String,
      required: true
    },
    expectedResult: {
      type: String,
      required: true
    }
  }],
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['draft', 'active', 'inactive', 'archived'],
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
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  estimatedTime: {
    type: Number, // 分钟
    default: 0
  },
  actualTime: {
    type: Number, // 分钟
    default: 0
  },
  testResults: [{
    executedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    result: {
      type: String,
      enum: ['passed', 'failed', 'blocked', 'skipped']
    },
    notes: String,
    executedAt: {
      type: Date,
      default: Date.now
    },
    attachments: [String]
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// 更新时自动更新updatedAt字段
testCaseSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model('TestCase', testCaseSchema);