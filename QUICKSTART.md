# Quick Start Guide - Tana Market

## 🚀 Getting Started in 5 Minutes

### Step 1: Install Dependencies

#### Backend
```bash
cd backend
npm install
```

#### Frontend
```bash
cd frontend
npm install
```

### Step 2: Configure Environment Variables

#### Backend (.env)
Create `backend/.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/tana_market
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
CHAPA_SECRET_KEY=your_chapa_secret_key
CHAPA_PUBLIC_KEY=your_chapa_public_key
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
ADMIN_EMAIL=admin@tanamarket.com
ADMIN_PASSWORD=admin123
```

#### Frontend (.env - Optional)
Create `frontend/.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

### Step 3: Start MongoDB

Make sure MongoDB is running on your system:
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env with your Atlas connection string
```

### Step 4: Setup Database

Create the database and collections:
```bash
cd backend
npm run setup-db
```

This will:
- ✅ Create the `tana_market` database
- ✅ Create all collections (users, products, orders, carts, comments, trackings, activitylogs, dailyreports)
- ✅ Create indexes for better performance

### Step 5: Create Admin User

```bash
cd backend
npm run create-admin
```

This will create an admin user with:
- Email: admin@tanamarket.com
- Password: admin123

**⚠️ Change the password after first login!**

### Step 6: Start the Application

#### Terminal 1 - Backend
```bash
cd backend
npm run dev
```
Backend will run on: http://localhost:5000

#### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```
Frontend will run on: http://localhost:3000

### Step 7: Access the Application

1. Open http://localhost:3000 in your browser
2. Login with admin credentials:
   - Email: `admin@tanamarket.com`
   - Password: `admin123`

## 📝 Default Credentials

### Admin
- Email: `admin@tanamarket.com`
- Password: `admin123`

### Create Test Customer
1. Click "Sign Up" on the homepage
2. Register with any email/password
3. You'll be logged in as a customer

## 🎯 Next Steps

1. **Add Products**: Go to Admin Panel → Products → Add Product
2. **Create Manager**: Go to Admin Panel → Users → Add Manager
3. **Test Shopping Flow**:
   - Login as customer
   - Browse products
   - Add to cart
   - Checkout (Note: Chapa payment requires valid API keys)

## 🔧 Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check MONGODB_URI in .env file
- For Atlas, ensure IP is whitelisted

### Port Already in Use
- Change PORT in backend/.env
- Update VITE_API_URL in frontend/.env if needed

### Chapa Payment Not Working
- Get API keys from https://chapa.co
- Add CHAPA_SECRET_KEY and CHAPA_PUBLIC_KEY to backend/.env
- Use test mode for development

## 📚 Documentation

See [README.md](./README.md) for full documentation.

## 🆘 Need Help?

- Check the README.md for detailed information
- Review the API endpoints documentation
- Check console logs for error messages

---

Happy Coding! 🎉

