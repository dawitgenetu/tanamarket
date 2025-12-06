# Tana Market - Full-Stack E-Commerce Platform

A modern, futuristic e-commerce platform built with React, Node.js, Express, MongoDB, and Chapa Payment Gateway.

## Features

### 🎯 Core Features
- **Multi-role System**: Admin, Manager, and Customer roles with different permissions
- **Product Management**: Full CRUD operations for products
- **Shopping Cart**: Add, update, and remove items from cart
- **Order Management**: Complete order lifecycle from creation to delivery
- **Payment Integration**: Chapa payment gateway integration
- **Order Tracking**: TANA tracking number system (TANA-YYYYMMDD-XXXX)
- **Comments & Reviews**: Product reviews and rating system
- **Activity Logging**: Track user activities
- **Daily Reports**: Sales and analytics reports
- **Responsive Design**: Modern, futuristic UI with seamless UX

### 👥 Role-Based Features

#### Admin
- Manage managers and customers
- CRUD products
- Approve/reject orders
- View sales reports and analytics
- Manage comments
- View activity logs
- Generate daily reports

#### Manager
- Add products
- Approve orders
- Handle shipping
- Manage comments and replies

#### Customer
- Browse products
- Add to cart
- Checkout with Chapa payment
- Track orders
- Cancel orders
- View dashboard

## Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose
- **JWT** for authentication
- **Chapa API** for payments
- **bcryptjs** for password hashing

### Frontend
- **React 18** with Vite
- **React Router** for navigation
- **React Query** for data fetching
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Recharts** for charts
- **Lucide React** for icons
- **React Hot Toast** for notifications

## Project Structure

```
tana-market/
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Chapa API keys

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/tana_market
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
CHAPA_SECRET_KEY=your_chapa_secret_key
CHAPA_PUBLIC_KEY=your_chapa_public_key
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

4. Start the server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (optional):
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new customer
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin/Manager)
- `PUT /api/products/:id` - Update product (Admin/Manager)
- `DELETE /api/products/:id` - Delete product (Admin/Manager)

### Orders
- `GET /api/orders` - Get orders
- `GET /api/orders/:id` - Get single order
- `POST /api/orders` - Create order
- `POST /api/orders/:id/payment` - Initialize payment
- `POST /api/orders/:id/verify` - Verify payment
- `PUT /api/orders/:id/approve` - Approve order (Admin/Manager)
- `PUT /api/orders/:id/ship` - Ship order (Admin/Manager)
- `PUT /api/orders/:id/cancel` - Cancel order

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:itemId` - Update cart item
- `DELETE /api/cart/:itemId` - Remove item from cart

### Comments
- `GET /api/comments/product/:productId` - Get product comments
- `POST /api/comments` - Create comment
- `POST /api/comments/:id/reply` - Reply to comment (Admin/Manager)
- `PUT /api/comments/:id/approve` - Approve comment (Admin/Manager)

### Reports
- `GET /api/reports/daily` - Get daily reports (Admin)
- `GET /api/reports/sales` - Get sales statistics (Admin)
- `GET /api/reports/top-products` - Get top products (Admin)
- `POST /api/reports/generate-daily` - Generate daily report (Admin)

### Users
- `GET /api/users` - Get all users (Admin)
- `POST /api/users` - Create user (Admin)
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user (Admin)

### Tracking
- `GET /api/tracking/:trackingNumber` - Get tracking information
- `PUT /api/tracking/:trackingNumber` - Update tracking (Admin/Manager)

## Payment Flow

1. Customer adds items to cart
2. Customer proceeds to checkout
3. Order is created with status "pending"
4. Payment is initialized with Chapa
5. Customer is redirected to Chapa payment page
6. After payment, callback verifies payment
7. Order status updates to "pending" (awaiting approval)
8. Admin/Manager approves order
9. Manager ships order (generates TANA tracking number)
10. Customer can track order using tracking number

## Tracking Number Format

TANA tracking numbers follow the format: `TANA-YYYYMMDD-XXXX`
- `TANA` - Prefix
- `YYYYMMDD` - Date (e.g., 20240115)
- `XXXX` - 4-digit random number

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- Input validation
- CORS configuration
- Secure API endpoints

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Support

For support, email support@tanamarket.com or open an issue in the repository.

---

Built with ❤️ for modern e-commerce


