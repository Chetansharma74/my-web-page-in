import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
  },
  techStack: [{
    type: String,
  }],
  liveUrl: {
    type: String,
    default: '',
  },
  githubUrl: {
    type: String,
    default: '',
  },
  thumbnail: {
    type: String,
    default: '',
  },
  featured: {
    type: Boolean,
    default: false,
  },
  category: {
    type: String,
    default: 'Web App',
  },
}, {
  timestamps: true,
});

export default mongoose.model('Project', projectSchema);
