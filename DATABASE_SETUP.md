# MongoDB Database Setup Guide

This guide will help you set up the MongoDB database and collections for Tana Market.

## Prerequisites

1. **MongoDB Installation**
   - Install MongoDB locally, OR
   - Use MongoDB Atlas (cloud), OR
   - Use Docker: `docker run -d -p 27017:27017 --name mongodb mongo`

2. **Node.js and npm** installed

## Quick Setup

### Step 1: Configure MongoDB Connection

Edit `backend/.env` file:

```env
MONGODB_URI=mongodb://localhost:27017/tana_market
```

For MongoDB Atlas (cloud):
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/tana_market?retryWrites=true&w=majority
```

### Step 2: Install Dependencies

```bash
cd backend
npm install
```

### Step 3: Run Database Setup Script

```bash
npm run setup-db
```

This script will:
- ✅ Connect to MongoDB
- ✅ Create the database `tana_market`
- ✅ Create all collections (tables):
  - `users` - User accounts (Admin, Manager, Customer)
  - `products` - Product catalog
  - `orders` - Customer orders
  - `carts` - Shopping carts
  - `comments` - Product reviews and comments
  - `trackings` - Order tracking information
  - `activitylogs` - User activity logs
  - `dailyreports` - Daily sales reports
- ✅ Create indexes for better performance
- ✅ Display database statistics

### Step 4: Create Admin User

```bash
npm run create-admin
```

This creates an admin user with:
- Email: `admin@tanamarket.com` (or from ADMIN_EMAIL in .env)
- Password: `admin123` (or from ADMIN_PASSWORD in .env)

**⚠️ Change the password after first login!**

## Database Collections (Tables)

### 1. users
- Stores user accounts (Admin, Manager, Customer)
- Fields: name, email, password, role, phone, address, isActive
- Indexes: email (unique), role

### 2. products
- Stores product catalog
- Fields: name, description, price, category, images, stock, sku, status
- Indexes: sku (unique), category, status, text search

### 3. orders
- Stores customer orders
- Fields: user, items, totalAmount, shippingAddress, paymentStatus, orderStatus, trackingNumber
- Indexes: user, orderStatus, paymentStatus, trackingNumber (unique), createdAt

### 4. carts
- Stores shopping carts
- Fields: user, items
- Indexes: user (unique)

### 5. comments
- Stores product reviews and comments
- Fields: product, user, comment, rating, replies, isApproved
- Indexes: product, user, isApproved

### 6. trackings
- Stores order tracking information
- Fields: order, trackingNumber, status, location, history
- Indexes: trackingNumber (unique), order

### 7. activitylogs
- Stores user activity logs
- Fields: user, action, entityType, entityId, details
- Indexes: user, createdAt, entityType+entityId

### 8. dailyreports
- Stores daily sales reports
- Fields: date, totalSales, totalOrders, revenue, topProducts
- Indexes: date (unique)

## Manual MongoDB Setup (Alternative)

If you prefer to set up manually using MongoDB shell:

```javascript
// Connect to MongoDB
use tana_market

// Create collections
db.createCollection("users")
db.createCollection("products")
db.createCollection("orders")
db.createCollection("carts")
db.createCollection("comments")
db.createCollection("trackings")
db.createCollection("activitylogs")
db.createCollection("dailyreports")

// Create indexes
db.users.createIndex({ email: 1 }, { unique: true })
db.products.createIndex({ sku: 1 }, { unique: true, sparse: true })
db.orders.createIndex({ trackingNumber: 1 }, { unique: true, sparse: true })
db.carts.createIndex({ user: 1 }, { unique: true })
db.trackings.createIndex({ trackingNumber: 1 }, { unique: true })
db.dailyreports.createIndex({ date: 1 }, { unique: true })
```

## Verify Setup

After running the setup script, you should see:

```
✅ Connected to MongoDB
📦 Database: tana_market

📋 Creating collections...
  ✅ Created collection: users
  ✅ Created collection: products
  ...

📊 Creating indexes...
  ✅ User indexes created
  ✅ Product indexes created
  ...

✅ Database setup completed successfully!
```

## Troubleshooting

### Connection Error
- Make sure MongoDB is running
- Check MONGODB_URI in .env file
- For Atlas, ensure IP is whitelisted

### Collection Already Exists
- This is normal if you've run the script before
- The script will skip existing collections

### Index Creation Error
- Some indexes may already exist
- The script will continue even if some indexes fail

## Next Steps

1. ✅ Database setup complete
2. ✅ Create admin user: `npm run create-admin`
3. ✅ Start backend server: `npm run dev`
4. ✅ Start frontend: `cd ../frontend && npm run dev`
5. ✅ Access application at http://localhost:3000

---

For more information, see [README.md](./README.md) and [QUICKSTART.md](./QUICKSTART.md)


