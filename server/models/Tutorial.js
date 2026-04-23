import mongoose from 'mongoose';

const tutorialSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
  },
  category: {
    type: String,
    required: true,
    enum: ['React', 'Node.js', 'Python', 'JavaScript', 'CSS', 'TypeScript', 'Database', 'DevOps', 'AI/ML'],
  },
  difficulty: {
    type: String,
    required: true,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
  },
  thumbnail: {
    type: String,
    default: '',
  },
  videoUrl: {
    type: String,
    default: '',
  },
  duration: {
    type: String,
    default: '',
  },
  tags: [{
    type: String,
  }],
  views: {
    type: Number,
    default: 0,
  },
  featured: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

tutorialSchema.index({ category: 1 });
tutorialSchema.index({ tags: 1 });

export default mongoose.model('Tutorial', tutorialSchema);
