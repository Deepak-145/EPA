require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Employee = require('../models/Employee');

const seed = async () => {
  await connectDB();

  const adminEmail = 'admin@example.com';
  const existing = await User.findOne({ email: adminEmail });
  if (existing) {
    console.log('Admin already exists');
  } else {
    await User.create({
      name: 'Admin',
      email: adminEmail,
      password: 'admin123',
      role: 'admin',
    });
    console.log('✅ Admin created: admin@example.com / admin123');
  }

  const empCount = await Employee.countDocuments();
  if (empCount === 0) {
    await Employee.insertMany([
      { name: 'Aman Verma', email: 'aman@example.com', department: 'Development', skills: ['React', 'Node.js', 'MongoDB'], performanceScore: 85, experience: 3 },
      { name: 'Priya Singh', email: 'priya@example.com', department: 'Design', skills: ['Figma', 'UX'], performanceScore: 78, experience: 4 },
      { name: 'Rahul Kumar', email: 'rahul@example.com', department: 'Development', skills: ['Python', 'Django'], performanceScore: 92, experience: 5 },
      { name: 'Sara Khan', email: 'sara@example.com', department: 'Marketing', skills: ['SEO', 'Content'], performanceScore: 70, experience: 2 },
    ]);
    console.log('✅ Sample employees seeded');
  }

  await mongoose.disconnect();
  process.exit(0);
};

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
