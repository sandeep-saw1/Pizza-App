// backend/seed/createAdmin.js
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

(async()=>{
  await mongoose.connect(process.env.MONGO_URI);
  const salt = await bcrypt.genSalt(10);
  const pwd = await bcrypt.hash('Admin@123', salt);
  const admin = new User({name:'Admin', email:'admin@pizza.com', password: pwd, isAdmin:true, isVerified:true});
  await admin.save();
  console.log('admin created');
  process.exit();
})();
