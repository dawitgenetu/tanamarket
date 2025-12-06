const mongoose = require('mongoose');
require('dotenv').config();

// Import all models to register them
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Comment = require('../models/Comment');
const Tracking = require('../models/Tracking');
const ActivityLog = require('../models/ActivityLog');
const DailyReport = require('../models/DailyReport');

const setupDatabase = async () => {
  try {
    // Connect to MongoDB
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/tana_market';
    console.log('🔌 Connecting to MongoDB...');
    console.log(`   URI: ${mongoURI.replace(/\/\/.*@/, '//***:***@')}\n`); // Hide credentials
    
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    const dbName = mongoose.connection.db.databaseName;
    console.log('✅ Connected to MongoDB');
    console.log(`📦 Database: ${dbName}\n`);

    // Create collections explicitly (MongoDB creates them automatically, but we'll do it explicitly)
    console.log('📋 Creating collections...\n');
    
    const collections = [
      { name: 'users', model: User },
      { name: 'products', model: Product },
      { name: 'orders', model: Order },
      { name: 'carts', model: Cart },
      { name: 'comments', model: Comment },
      { name: 'trackings', model: Tracking },
      { name: 'activitylogs', model: ActivityLog },
      { name: 'dailyreports', model: DailyReport },
    ];

    for (const collection of collections) {
      try {
        // Check if collection exists
        const existingCollections = await mongoose.connection.db.listCollections({ name: collection.name }).toArray();
        
        if (existingCollections.length === 0) {
          // Create collection
          await mongoose.connection.db.createCollection(collection.name);
          console.log(`  ✅ Created collection: ${collection.name}`);
        } else {
          console.log(`  ℹ️  Collection already exists: ${collection.name}`);
        }
      } catch (error) {
        console.log(`  ⚠️  Error with ${collection.name}: ${error.message}`);
      }
    }

    console.log('\n📊 Creating indexes for better performance...\n');

    // User indexes
    try {
      await User.collection.createIndex({ email: 1 }, { unique: true, name: 'email_unique' });
      await User.collection.createIndex({ role: 1 }, { name: 'role_index' });
      console.log('  ✅ User indexes created');
    } catch (error) {
      console.log(`  ⚠️  User indexes: ${error.message}`);
    }

    // Product indexes
    try {
      await Product.collection.createIndex({ sku: 1 }, { unique: true, sparse: true, name: 'sku_unique' });
      await Product.collection.createIndex({ category: 1 }, { name: 'category_index' });
      await Product.collection.createIndex({ status: 1 }, { name: 'status_index' });
      await Product.collection.createIndex({ name: 'text', description: 'text' }, { name: 'text_search' });
      console.log('  ✅ Product indexes created');
    } catch (error) {
      console.log(`  ⚠️  Product indexes: ${error.message}`);
    }

    // Order indexes
    try {
      await Order.collection.createIndex({ user: 1 }, { name: 'user_index' });
      await Order.collection.createIndex({ orderStatus: 1 }, { name: 'orderStatus_index' });
      await Order.collection.createIndex({ paymentStatus: 1 }, { name: 'paymentStatus_index' });
      await Order.collection.createIndex({ trackingNumber: 1 }, { unique: true, sparse: true, name: 'trackingNumber_unique' });
      await Order.collection.createIndex({ createdAt: -1 }, { name: 'createdAt_index' });
      console.log('  ✅ Order indexes created');
    } catch (error) {
      console.log(`  ⚠️  Order indexes: ${error.message}`);
    }

    // Cart indexes
    try {
      await Cart.collection.createIndex({ user: 1 }, { unique: true, name: 'user_unique' });
      console.log('  ✅ Cart indexes created');
    } catch (error) {
      console.log(`  ⚠️  Cart indexes: ${error.message}`);
    }

    // Comment indexes
    try {
      await Comment.collection.createIndex({ product: 1 }, { name: 'product_index' });
      await Comment.collection.createIndex({ user: 1 }, { name: 'user_index' });
      await Comment.collection.createIndex({ isApproved: 1 }, { name: 'isApproved_index' });
      console.log('  ✅ Comment indexes created');
    } catch (error) {
      console.log(`  ⚠️  Comment indexes: ${error.message}`);
    }

    // Tracking indexes
    try {
      await Tracking.collection.createIndex({ trackingNumber: 1 }, { unique: true, name: 'trackingNumber_unique' });
      await Tracking.collection.createIndex({ order: 1 }, { name: 'order_index' });
      console.log('  ✅ Tracking indexes created');
    } catch (error) {
      console.log(`  ⚠️  Tracking indexes: ${error.message}`);
    }

    // ActivityLog indexes
    try {
      await ActivityLog.collection.createIndex({ user: 1 }, { name: 'user_index' });
      await ActivityLog.collection.createIndex({ createdAt: -1 }, { name: 'createdAt_index' });
      await ActivityLog.collection.createIndex({ entityType: 1, entityId: 1 }, { name: 'entity_index' });
      console.log('  ✅ ActivityLog indexes created');
    } catch (error) {
      console.log(`  ⚠️  ActivityLog indexes: ${error.message}`);
    }

    // DailyReport indexes
    try {
      await DailyReport.collection.createIndex({ date: 1 }, { unique: true, name: 'date_unique' });
      await DailyReport.collection.createIndex({ date: -1 }, { name: 'date_desc_index' });
      console.log('  ✅ DailyReport indexes created');
    } catch (error) {
      console.log(`  ⚠️  DailyReport indexes: ${error.message}`);
    }

    console.log('\n📊 Database Statistics:\n');

    // Get collection stats
    const allCollections = await mongoose.connection.db.listCollections().toArray();
    
    for (const collectionInfo of allCollections) {
      try {
        const stats = await mongoose.connection.db.collection(collectionInfo.name).stats();
        const indexes = await mongoose.connection.db.collection(collectionInfo.name).indexes();
        console.log(`  📦 ${collectionInfo.name}:`);
        console.log(`     - Documents: ${stats.count}`);
        console.log(`     - Size: ${(stats.size / 1024).toFixed(2)} KB`);
        console.log(`     - Indexes: ${indexes.length}`);
      } catch (error) {
        console.log(`  📦 ${collectionInfo.name}: (error getting stats)`);
      }
    }

    console.log('\n✅ Database setup completed successfully!');
    console.log('\n💡 Next steps:');
    console.log('   1. Run: npm run create-admin (to create an admin user)');
    console.log('   2. Start the server: npm run dev');
    console.log('   3. Access the API at: http://localhost:5000/api\n');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error setting up database:', error.message);
    if (error.stack) {
      console.error(error.stack);
    }
    process.exit(1);
  }
};

// Run the setup
setupDatabase();
