import mongoose from 'mongoose';

const registrationSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  studentId: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  year: {
    type: String,
    required: true,
    enum: ['1st', '2nd', '3rd', '4th']
  },
  branch: {
    type: String,
    required: true,
    trim: true
  },
  club: {
    type: String,
    required: true,
    enum: ['dance', 'drama', 'fine-arts', 'music']
  },
  experience: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    default: 'beginner'
  },
  motivation: {
    type: String,
    required: true,
    maxlength: 500
  },
  portfolioFile: {
    type: String, // Cloudinary URL
    required: function() {
      return this.club === 'dance' || this.club === 'drama' || this.club === 'music';
    }
  },
  portfolioFileType: {
    type: String,
    enum: ['audio', 'video'],
    required: function() {
      return this.club === 'dance' || this.club === 'drama' || this.club === 'music';
    }
  },
  registrationDate: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  }
}, {
  timestamps: true
});

export default mongoose.model('Registration', registrationSchema);