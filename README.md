# T_Shirt 2000 Store 🏆

> Premium Zamalek FC Merchandise E-Commerce Store

A full-stack e-commerce platform built with **React + Vite + Tailwind CSS** frontend and **Node.js + Express + MongoDB** backend.

---

## 🌟 Features

### Customer Features
- 🏠 **Home Page** — Hero slider, categories, featured products, deals
- 🛍️ **Shop** — Browse products with filters (category, size, price, search)
- 📦 **Product Details** — Image gallery with zoom, size/color selection, reviews
- 🛒 **Shopping Cart** — Add/remove items, quantity control, shipping calculator
- 💳 **Checkout** — Vodafone Cash / InstaPay payment with screenshot upload
- 📋 **Order Tracking** — Track order status with visual timeline
- ❤️ **Wishlist** — Save favorite products
- 🔐 **Authentication** — Register, login with JWT

### Admin Dashboard
- 📊 **Dashboard** — Revenue, orders, products, users stats
- 🏷️ **Manage Products** — Full CRUD with image upload, sizes, colors
- 📦 **Manage Orders** — View, accept/reject, update status, print invoice
- 🚚 **Manage Shipping** — Set rates per governorate
- 💰 **Manage Payment** — Update Vodafone Cash / InstaPay details
- 👥 **Manage Users** — View, block/unblock, delete customers

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite 5, Tailwind CSS 3 |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcrypt |
| Images | Cloudinary |
| Icons | react-icons |
| HTTP | Axios |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Cloudinary account (for image uploads)

### 1. Clone & Setup Backend

```bash
cd backend
npm install
```

Create `.env` file (copy from `.env.example`):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/tshirt2000
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=30d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Seed the database:
```bash
npm run seed
```

Start the backend:
```bash
npm run dev
```

### 2. Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:3000` with API proxy to backend.

### 3. Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@tshirt2000.com | admin123456 |
| User | ahmed@test.com | user123456 |

---

## 📁 Project Structure

```
T_Shirt 2000 Store/
├── backend/
│   ├── config/          # DB & Cloudinary config
│   ├── controllers/     # Route handlers
│   ├── middleware/       # Auth & upload
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── seed/            # Database seeder
│   ├── utils/           # Helpers
│   └── server.js        # Entry point
├── frontend/
│   └── src/
│       ├── components/  # Reusable UI
│       ├── context/     # React contexts
│       ├── pages/       # All pages
│       ├── services/    # API layer
│       └── App.jsx      # Router
└── README.md
```

---

## 🎨 Design System

- **Theme**: Dark modern with glassmorphism
- **Colors**: Zamalek white (#FFFFFF) + red (#E31B23)
- **Typography**: Inter (Google Fonts)
- **Effects**: Backdrop blur, glow, smooth animations
- **Responsive**: Mobile-first, works on all devices

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Login |
| GET | /api/products | List products |
| GET | /api/products/:id | Product details |
| POST | /api/orders | Create order |
| GET | /api/orders/my | My orders |
| GET | /api/shipping | Shipping rates |
| GET | /api/payment | Payment info |
| POST | /api/reviews | Add review |
| GET/POST/DELETE | /api/wishlist | Wishlist ops |

Admin endpoints require JWT + admin role.

---

Built with ❤️ for Zamalek SC fans
