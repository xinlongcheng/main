import mongoose from 'mongoose';

const gameRecordSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  gameType: {
    type: String,
    enum: ['test_case_review', 'bug_hunting', 'exploratory_testing'],
    required: true
  },
  score: {
    type: Number,
    required: true,
    min: 0
  },
  level: {
    type: Number,
    default: 1
  },
  timeSpent: {
    type: Number, // 秒
    default: 0
  },
  accuracy: {
    type: Number, // 百分比
    min: 0,
    max: 100,
    default: 0
  },
  completedAt: {
    type: Date,
    default: Date.now
  },
  achievements: [{
    name: String,
    description: String,
    earnedAt: {
      type: Date,
      default: Date.now
    }
  }],
  gameData: {
    // 游戏特定数据
    testCasesReviewed: Number,
    bugsFound: Number,
    criticalIssues: Number,
    efficiency: Number
  }
});

// 复合索引，用于快速查询排行榜
gameRecordSchema.index({ gameType: 1, score: -1, completedAt: -1 });
gameRecordSchema.index({ userId: 1, gameType: 1 });

export default mongoose.model('GameRecord', gameRecordSchema);