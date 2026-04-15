# 🛍️ ShopInn — Full-Stack E-Commerce App

A feature-complete Indian e-commerce platform built with **React + Redux + Node.js + MongoDB Atlas**.

---

## 🚀 Quick Start

### 1. Clone / unzip and install dependencies

```bash
# Root
npm install

# Install client & server deps together
cd client && npm install
cd ../server && npm install
```

### 2. Configure environment variables

```bash
cd server
cp .env.example .env
# Edit .env and add your MongoDB Atlas URI + JWT secret
```

### 3. Seed the database (50 products — 20 real + 30 dummy)

```bash
cd server
npm run seed
```

Expected output:
```
✅ Database seeded successfully!
📦 50 products inserted (20 real + 30 dummy)
👤 Admin: admin@shopinn.in / Admin@123
👤 User:  user@shopinn.in  / User@123
```

### 4. Start development servers

```bash
# From root (starts both client + server via concurrently)
npm run dev

# OR separately:
cd server && npm run dev      # API on http://localhost:5000
cd client && npm run dev      # UI  on http://localhost:5173
```

---

## 🗄️ MongoDB Atlas Setup

1. Go to [cloud.mongodb.com](https://cloud.mongodb.com) → Create a free M0 cluster
2. Create a database user (Settings → Database Access)
3. Whitelist your IP (Network Access → `0.0.0.0/0` for dev)
4. Get your connection string and paste it into `server/.env` as `MONGO_URI`

---

## 📦 Products in the Seed

### Real Products (20) — with real brand images & current Indian prices

| # | Product | Price |
|---|---------|-------|
| 1 | Apple iPhone 15 Pro Max 256GB | ₹1,34,900 |
| 2 | Samsung Galaxy S24 Ultra 12GB/256GB | ₹1,24,999 |
| 3 | Sony WH-1000XM5 Headphones | ₹24,990 |
| 4 | Apple MacBook Air 15" M3 8GB/256GB | ₹1,29,900 |
| 5 | PlayStation 5 Slim Disc Edition | ₹54,990 |
| 6 | OnePlus 12 5G 16GB/512GB | ₹64,999 |
| 7 | Samsung Galaxy Watch 6 Classic 47mm | ₹34,999 |
| 8 | Dell XPS 15 9530 i7 32GB/1TB OLED | ₹1,49,999 |
| 9 | boAt Airdopes 141 TWS Earbuds | ₹999 |
| 10 | Levi's 511 Slim Fit Jeans | ₹2,799 |
| 11 | Nike Air Max 270 React Running Shoes | ₹10,995 |
| 12 | Instant Pot Duo 7-in-1 6L | ₹7,499 |
| 13 | Atomic Habits (Paperback) | ₹399 |
| 14 | L'Oréal Revitalift Retinol Serum 30ml | ₹1,199 |
| 15 | Dyson V15 Detect Cordless Vacuum | ₹62,900 |
| 16 | LEGO Technic Bugatti Chiron 42083 | ₹29,999 |
| 17 | Fitbit Charge 6 Fitness Tracker | ₹14,999 |
| 18 | Adidas Ultraboost 23 Running Shoes | ₹16,999 |
| 19 | Nescafé Gold Blend 200g Tin | ₹699 |
| 20 | Weber Spirit II E-310 BBQ Grill | ₹52,999 |

### Dummy Products (30) — across all categories with placeholder images

Electronics, Fashion, Home & Kitchen, Books, Sports, Beauty, Toys, Grocery, Health, Tools, Automotive — all categories are covered.

---

## 🏗️ Project Structure

```
shopinn/
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── api/             # Axios instance
│   │   ├── components/      # Reusable UI components
│   │   │   ├── cart/        # CartDrawer
│   │   │   ├── layout/      # Navbar, Footer, Layout
│   │   │   ├── product/     # ProductCard
│   │   │   └── ui/          # Spinner, StarRating, ProtectedRoute
│   │   ├── pages/           # Route-level pages
│   │   │   ├── admin/       # Admin dashboard, products, orders, users
│   │   │   └── ...
│   │   ├── store/           # Redux store + slices
│   │   └── App.jsx
│   └── package.json
│
└── server/                  # Express + MongoDB API
    ├── src/
    │   ├── config/
    │   │   ├── db.js        # MongoDB connection
    │   │   └── seeder.js    # ← 50-product database seeder
    │   ├── controllers/     # Business logic
    │   ├── middleware/      # Auth, error handler
    │   ├── models/          # Mongoose schemas
    │   ├── routes/          # Express routers
    │   └── server.js        # Entry point
    ├── .env.example         # ← Copy to .env and fill in values
    └── package.json
```

---

## 🔑 Default Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@shopinn.in | Admin@123 |
| User  | user@shopinn.in  | User@123  |

---

## 📋 Features

- ✅ Product listing with search, filter, sort, pagination
- ✅ Product detail page with image gallery, reviews, ratings
- ✅ Shopping cart (local for guests, synced for logged-in users)
- ✅ Wishlist
- ✅ User auth (JWT + httpOnly cookies)
- ✅ Order management & tracking
- ✅ Checkout with address form
- ✅ Admin dashboard — manage products, orders, users
- ✅ Image upload via Cloudinary
- ✅ Stripe payment integration
- ✅ Email notifications

---

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Vite, Redux Toolkit, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas (Mongoose) |
| Auth | JWT, bcryptjs, httpOnly cookies |
| Payments | Stripe |
| Images | Cloudinary |
| Email | Nodemailer |
