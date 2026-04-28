# 👨‍🍳 ChefKart 2.0 - Premium Chef Marketplace

[![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?style=flat-square&logo=node.js)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB%20%2B%20Mongoose-47A248?style=flat-square&logo=mongodb)](https://www.mongodb.com/)
[![TailwindCSS](https://img.shields.io/badge/Styling-Tailwind%20CSS-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

**ChefKart 2.0** is a high-performance, editorial-grade culinary marketplace designed to bridge the gap between professional chefs and food enthusiasts. Built with a focus on **visual excellence**, **production security**, and **seamless user experience**.

---

## 🌟 Key Features

### 🍽️ Professional Marketplace
- **Curated Chef Roster**: Explore editorial-grade profiles of top-tier chefs.
- **Smart Filtering**: Locate culinary experts by specialty, cuisine, and service location.
- **Dynamic Dashboard**: Integrated marketplace and dashboard view for booked services.

### 💳 Secure Ecosystem
- **Razorpay Integration**: End-to-end encrypted payment processing for bookings.
- **Google OAuth 2.0**: Seamless, one-tap authentication for both Users and Chefs.
- **JWT Protection**: Secure state management and protected API endpoints.

### 🎨 Visual & UX Excellence
- **Glassmorphic Design**: A modern, premium UI with smooth gradients and transparency effects.
- **Framer Motion Animations**: Fluid transitions and interactive micro-animations.
- **Skeleton Loaders**: Polished loading states for a frustration-free experience.
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices.

---

## 🛡️ Production Hardening (Security First)

The platform has been meticulously audited and secured for production readiness:

- **Helmet.js**: Configured with strict HTTP headers to prevent XSS and Clickjacking.
- **Rate Limiting**: Integrated DDoS and brute-force protection (100 requests per 15 mins).
- **XSS & HPP Protection**: Sanitized inputs and prevention of HTTP Parameter Pollution.
- **CORS Management**: Restricted origin policies to ensure API integrity.
- **Centralized Error Handling**: Secure error middleware that masks sensitive stack traces in production.

---

## ⚡ Technical Architecture

### Tech Stack
- **Frontend**: `React 19`, `Vite 8`, `TailwindCSS 3`, `Framer Motion`, `Lucide React`
- **Backend**: `Node.js 20`, `Express 5`, `Socket.io` (Real-time notifications)
- **Database**: `MongoDB` with `Mongoose` ODM
- **Payments**: `Razorpay SDK`
- **Auth**: `Passport-like Google Strategy`, `JSON Web Tokens (JWT)`

### Optimization
- **Server-Side Pagination**: Efficient handling of large chef rosters.
- **Database Indexing**: Optimized search queries for email, role, and specialties.
- **Vite Proxying**: Seamless frontend-to-backend communication during development.

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** (v18.x or higher)
- **MongoDB** (Atlas account or local instance)
- **Razorpay** (API Key and Secret)
- **Google Cloud Console** (OAuth Client ID)

### 2. Environment Configuration

#### Backend (`/backend/.env`)
```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_secure_random_string
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
GOOGLE_CLIENT_ID=your_google_client_id
FRONTEND_URL=http://localhost:5173
```

#### Frontend (`/frontend/.env`)
```env
VITE_API_URL=
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```
> *Note: `VITE_API_URL` is left empty to utilize the Vite Proxy configured in `vite.config.js`.*

### 3. Installation

```bash
# Clone the repository
git clone https://github.com/your-username/chefkart.git
cd chefkart

# Install Backend dependencies
cd backend
npm install

# Install Frontend dependencies
cd ../frontend
npm install
```

### 4. Running the Project

**Start Backend:**
```bash
cd backend
npm run dev
```

**Start Frontend:**
```bash
cd frontend
npm run dev
```

---

## 📁 Project Structure

```text
chefkart/
├── frontend/             # React + Vite application
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Main application views
│   │   ├── context/      # Auth & Global state
│   │   └── styles/       # Global CSS & Tailwind configs
├── backend/              # Node.js + Express API
│   ├── controllers/      # Route logic handlers
│   ├── models/           # Mongoose schemas
│   ├── routes/           # API endpoint definitions
│   └── middleware/       # Security & Auth filters
└── README.md             # Project documentation
```

---

## 🤝 Contributing

1. **Fork** the repository.
2. **Create** your feature branch (`git checkout -b feature/CoolFeature`).
3. **Commit** your changes (`git commit -m 'Add some CoolFeature'`).
4. **Push** to the branch (`git push origin feature/CoolFeature`).
5. **Open** a Pull Request.

---

Built with ❤️ by [Prakhar Raj](https://github.com/paradox-prakhar) & The Culinary Tech Team.
