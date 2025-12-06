const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

const testLogin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/tana_market', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ Connected to MongoDB\n');

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@tanamarket.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

    console.log('🔍 Testing login for admin user...\n');
    console.log(`Email: ${adminEmail}`);
    console.log(`Password: ${adminPassword}\n`);

    // Check if JWT_SECRET is set
    if (!process.env.JWT_SECRET) {
      console.log('❌ JWT_SECRET is not set in .env file!');
      console.log('   Add this to your .env file: JWT_SECRET=your_super_secret_jwt_key\n');
    } else {
      console.log('✅ JWT_SECRET is set\n');
    }

    // Find user
    const normalizedEmail = adminEmail.toLowerCase().trim();
    console.log(`Looking for user with email: ${normalizedEmail}`);
    
    const user = await User.findOne({ email: normalizedEmail }).select('+password');
    
    if (!user) {
      console.log('❌ User not found!');
      console.log('   Run: npm run create-admin\n');
      process.exit(1);
    }

    console.log('✅ User found!');
    console.log(`   Name: ${user.name}`);
    console.log(`   Email: ${user.email}`);
    console.log(`   Role: ${user.role}`);
    console.log(`   Active: ${user.isActive}`);
    console.log(`   Has password: ${user.password ? 'Yes' : 'No'}\n`);

    // Test password comparison
    console.log('🔐 Testing password comparison...');
    const isMatch = await user.comparePassword(adminPassword);
    
    if (isMatch) {
      console.log('✅ Password matches!\n');
      console.log('✅ Login should work!');
      console.log('\n💡 If login still fails, check:');
      console.log('   1. Backend server is running');
      console.log('   2. JWT_SECRET is set in .env');
      console.log('   3. Frontend is sending correct email/password');
      console.log('   4. Check browser console for errors\n');
    } else {
      console.log('❌ Password does not match!');
      console.log('   The password in database might be different.');
      console.log('   Try deleting the admin user and creating a new one.\n');
    }

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.stack) {
      console.error(error.stack);
    }
    process.exit(1);
  }
};

testLogin();


