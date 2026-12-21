# LuxeAura — Full-Stack MERN E-Commerce & Rental Platform

A production-grade, interview-ready full-stack E-Commerce & Couture Rental platform rebuilt from the original `website2` frontend using **React (Vite)**, **Redux Toolkit**, **Node.js**, **Express.js**, and **MongoDB (Mongoose)**.

The frontend faithfully preserves the original visual design language: blush-pink curved SVG header (`#f1b0b0`), `Fraunces` & `Great Vibes` typography, 4-slide pastel hero carousel with floating imagery, 3D flip service cards, hover-crossfade luxury product cards, quick-view **"Try It"** modal, pill-shaped filter bar, gallery slider, and circular pink brand footer.

---

## Project Architecture

```
website2-mern/
├── client/                     # Frontend (React 19 + Vite + Redux Toolkit)
│   ├── public/assets/images/   # Product, hero, gallery & brand images from website2
│   └── src/
│       ├── components/
│       │   ├── common/         # Button, Input, Modal, Loader, RatingStars, Badge, EmptyState
│       │   ├── layout/         # AnnouncementBar, Navbar, Footer, ProtectedRoute
│       │   ├── product/        # ProductCard, ProductGrid, ProductFilter, ImageGallery, QuickViewModal
│       │   └── cart/           # CartItem, CartDrawer, OrderSummary
│       ├── hooks/              # useAuth, useDebounce, useFetch
│       ├── pages/              # Home, Shop, ProductDetails, Cart, Wishlist, Checkout,
│       │                       # Login, Register, Profile, Orders, AdminDashboard, Events, About, Contact
│       ├── services/           # api.js (Axios + JWT interceptor), auth/product/cart/order services
│       ├── store/              # store.js, authSlice, cartSlice, productSlice, wishlistSlice
│       ├── utils/              # formatters (₹ INR, date), validators, constants
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css           # Global CSS variables & exact original design system
│
└── server/                     # Backend (Node.js + Express + MongoDB/Mongoose)
    ├── config/db.js            # MongoDB Atlas connection
    ├── controllers/            # authController, productController, cartController, orderController
    ├── middleware/             # authMiddleware (JWT), adminMiddleware, errorMiddleware
    ├── models/                 # User, Product, Cart, Order (ObjectId refs + timestamps)
    ├── routes/                 # authRoutes, productRoutes, cartRoutes, orderRoutes
    ├── utils/                  # generateToken, asyncHandler, seeder.js
    └── server.js               # Express entry point with Helmet, CORS & rate limiting
```

---

## Key Features

- **Exact Design Preservation:** Pixel-consistent palette (`#f1b0b0`, `#fa8f8f`, `#ff3366`, `#eff5fa`, `#fcebe2`, `#dee5f8`, `#fcf0db`), typography (`Fraunces`, `Great Vibes`, `Mr Dafoe`), curved header SVG, and animations.
- **Reusable Component System:** Configurable prop-driven `<Button />`, `<Input />`, `<Modal />`, `<ProductCard />`, `<ProductFilter />`, `<OrderSummary />`, and skeleton `<Loader />`.
- **Redux Toolkit State Management:** Persistent `auth`, `cart` (supporting **Buy & Rent** modes), `products`, and `wishlist` slices.
- **Performance Optimization:** Custom `useDebounce` hook (400ms delay) on the Shop search bar prevents spamming API requests on every keystroke.
- **Secure Backend:**
  - `bcryptjs` salted password hashing via Mongoose pre-save hook.
  - Dual JWT delivery (HTTP-only cookie + `Authorization: Bearer` header).
  - Server-side price recomputation in `POST /api/orders` to prevent client-side price tampering.
  - Coupon engine (`LUXE10` = 10%, `WEDDING15` = 15%, `FESTIVE20` = 20%).
  - Helmet security headers, strict CORS allowlist, auth rate limiting, and global error middleware.
- **Admin Dashboard:** Real-time KPI stats (revenue, orders, products, users), full Product CRUD modal, and Order status management.

---

## Local Setup Guide

### 1. Prerequisites
- **Node.js** v18+ (verified on v24)
- **MongoDB Atlas** free cluster URI (or local MongoDB instance)

### 2. Configure & Start Backend (`/server`)
```bash
cd server
npm install
cp .env.example .env
```
Update `server/.env` with your MongoDB URI and a strong `JWT_SECRET`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/luxeaura_ecommerce?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

Seed the database with 14 realistic sample products + Admin & Demo accounts:
```bash
npm run seed
```
Start the Express API:
```bash
npm run dev
```
Health check: `http://localhost:5000/api/health`

### 3. Configure & Start Frontend (`/client`)
```bash
cd client
npm install
cp .env.example .env
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## Seeded Demo Accounts

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@luxeaura.in` | `Admin@123` |
| **Customer** | `priya@luxeaura.in` | `User@123` |

*(Change default passwords in production via `ADMIN_PASSWORD` / `DEMO_USER_PASSWORD` env vars before running `npm run seed`.)*

---

## REST API Documentation

### Auth (`/api/auth`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new customer account |
| `POST` | `/api/auth/login` | Public | Login and receive JWT cookie + token |
| `POST` | `/api/auth/logout` | Public | Clear HTTP-only JWT cookie |
| `GET` | `/api/auth/profile` | Private | Fetch logged-in user profile & wishlist |
| `PUT` | `/api/auth/profile` | Private | Update profile, address, or password |
| `POST` | `/api/auth/wishlist/:productId` | Private | Toggle product in wishlist |
| `GET` | `/api/auth/users` | Admin | List all registered users |

### Products (`/api/products`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/products` | Public | Query with `search`, `category`, `occasion`, `collectionTag`, `minPrice`, `maxPrice`, `sort` (`newest`, `rating`, `price_asc`, `price_desc`), `page`, `limit`, `featured` |
| `GET` | `/api/products/:id` | Public | Fetch single product details & reviews |
| `POST` | `/api/products` | Admin | Create a new product |
| `PUT` | `/api/products/:id` | Admin | Update an existing product |
| `DELETE` | `/api/products/:id` | Admin | Delete a product |
| `POST` | `/api/products/:id/reviews` | Private | Submit a product review & recalculate average rating |

### Cart (`/api/cart`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/cart` | Private | Fetch user's MongoDB-backed cart |
| `POST` | `/api/cart` | Private | Add item or increment quantity |
| `PUT` | `/api/cart/:itemId` | Private | Update quantity, size, or color |
| `DELETE` | `/api/cart/:itemId` | Private | Remove item from cart |
| `DELETE` | `/api/cart` | Private | Clear entire cart |

### Orders (`/api/orders`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/orders` | Private | Create order with server-side price & coupon verification |
| `GET` | `/api/orders/myorders` | Private | Fetch current user's order history |
| `GET` | `/api/orders/:id` | Private | Fetch single order by ID (owner or admin) |
| `GET` | `/api/orders` | Admin | Fetch all orders + total revenue |
| `PUT` | `/api/orders/:id/status` | Admin | Update order fulfillment status |

---

## Coupon Codes
- `LUXE10` — 10% off subtotal
- `WEDDING15` — 15% off subtotal
- `FESTIVE20` — 20% off subtotal
