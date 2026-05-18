const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Invalid email'],
    },
    department: { type: String, required: [true, 'Department is required'], trim: true },
    skills: { type: [String], default: [] },
    performanceScore: {
      type: Number,
      required: [true, 'Performance score is required'],
      min: 0,
      max: 100,
    },
    experience: { type: Number, required: [true, 'Experience is required'], min: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Employee', employeeSchema);
