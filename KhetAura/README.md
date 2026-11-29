# KhetAura - Agricultural Marketplace

A farmer-to-buyer marketplace application built with React Native, Expo, Node.js, Express, and PostgreSQL.

## Project Structure

```
KhetAura/
├── mobile/                 # React Native Expo frontend
│   ├── app/               # Expo Router screens
│   │   ├── (auth)/        # Authentication screens
│   │   ├── (buyer)/       # Buyer module
│   │   ├── (farmer)/      # Farmer module
│   │   └── (admin)/       # Admin module
│   ├── components/        # Reusable components
│   ├── context/           # React Context providers
│   ├── services/          # API service layer
│   └── constants/        # App constants
└── backend/               # Node.js/Express backend
    ├── config/            # Database configuration
    ├── middleware/        # Express middleware
    ├── routes/            # API routes
    └── server.js          # Server entry point
```

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)
- Expo CLI
- npm or yarn

## Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure `.env` with your database credentials:
```
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=khetaura
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:8081
```

5. Create PostgreSQL database:
```sql
CREATE DATABASE khetaura;
```

6. Initialize database schema:
```bash
psql -U postgres -d khetaura -f config/init-db.sql
```

7. Start backend server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

## Frontend Setup

1. Navigate to mobile directory:
```bash
cd mobile
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure `.env`:
```
EXPO_PUBLIC_API_URL=http://localhost:5000/api
```

5. Start Expo development server:
```bash
npm start
```

6. Run on device/simulator:
- Press `a` for Android emulator
- Press `i` for iOS simulator
- Scan QR code with Expo Go app for physical device

## Features

### Buyer Module
- Browse agricultural products
- Search and filter by category
- View product details with farmer information
- Add to cart functionality
- Place orders
- Order history tracking

### Farmer Module
- Dashboard with statistics
- Add and manage products
- View incoming orders
- Update order statuses
- Track sales and revenue

### Admin Module
- Platform statistics dashboard
- User management
- Product moderation
- Order monitoring
- Category management

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (farmer)
- `PUT /api/products/:id` - Update product (farmer)
- `DELETE /api/products/:id` - Delete product (farmer)
- `GET /api/products/farmer/my-products` - Get farmer's products

### Orders
- `POST /api/orders` - Create order (buyer)
- `GET /api/orders/my-orders` - Get buyer's orders
- `GET /api/orders/:id` - Get order details
- `GET /api/orders/farmer/orders` - Get farmer's orders
- `PUT /api/orders/:id/status` - Update order status
- `GET /api/orders/admin/all-orders` - Get all orders (admin)

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/all` - Get all users (admin)
- `GET /api/users/farmers` - Get all farmers

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category (admin)
- `PUT /api/categories/:id` - Update category (admin)
- `DELETE /api/categories/:id` - Delete category (admin)

## Database Schema

### Tables
- `users` - User accounts (buyer, farmer, admin)
- `categories` - Product categories
- `products` - Agricultural products
- `orders` - Customer orders
- `order_items` - Individual order items

## Default Admin Credentials

Email: `admin@khetaura.com`
Password: `admin123`

**Important:** Change the default admin password in production!

## Technology Stack

### Frontend
- React Native
- Expo SDK 58
- Expo Router
- Lucide React Native (icons)
- AsyncStorage

### Backend
- Node.js
- Express
- PostgreSQL
- pg (PostgreSQL client)
- bcryptjs (password hashing)
- jsonwebtoken (JWT authentication)
- express-validator (input validation)

## Design System

- Primary Color: `#14532D` (Deep Green)
- Secondary Color: `#22C55E` (Fresh Green)
- Accent Color: `#F59E0B` (Gold)
- Background: `#F8FAF5` (Soft White)

## Development Notes

- The app uses Expo Router for file-based routing
- Authentication state is managed via React Context
- API calls use the centralized API service
- All screens maintain the established KhetAura design system
- Mock data is used in some screens until backend integration is complete

## License

This project is proprietary software.
