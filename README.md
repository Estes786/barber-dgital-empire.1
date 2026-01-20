# 🔥 Barbershop DNA - Digital Marketplace

> **The Ultimate Digital Transformation Platform for Indonesian Barbershops**

[![Tech Stack](https://img.shields.io/badge/Stack-Hono%20%2B%20Cloudflare-orange)]()
[![Status](https://img.shields.io/badge/Status-Phase%201%20Foundation-yellow)]()
[![License](https://img.shields.io/badge/License-MIT-blue)]()

---

## 📊 Project Overview

**Barbershop DNA** is a two-sided marketplace platform connecting **customers** with **barbers/barbershops** across Indonesia. Built with modern edge-first technology for speed, scalability, and mobile-first experience.

### 🎯 Core Mission
Transform traditional barbershops into **tech-enabled grooming empires** by providing:
- 🕒 24/7 online booking system
- 💳 Payment processing & automation
- 🎁 Loyalty & retention programs
- 🤖 AI-powered features (Virtual Try-On, Chatbot)
- 📊 Business analytics & insights

---

## 🚀 Tech Stack

### **Frontend**
- Vanilla JavaScript (mobile-optimized, fast loading)
- TailwindCSS via CDN (utility-first CSS)
- Font Awesome Icons
- Responsive & PWA-ready

### **Backend**
- Hono Framework (lightweight, fast)
- TypeScript
- Cloudflare Workers (edge runtime)
- Vite (build tool)

### **Infrastructure**
- Cloudflare Pages (hosting)
- Cloudflare D1 (SQLite database - coming soon)
- Cloudflare KV (key-value storage - coming soon)
- Cloudflare R2 (file storage - coming soon)

---

## 🏗️ Project Structure

```
barbershop-dna/
├── src/
│   └── index.tsx                    # Main Hono application
├── public/
│   └── static/
│       ├── app.js                   # Frontend JavaScript
│       └── styles.css               # Custom CSS
├── migrations/                      # Database migrations
├── ecosystem.config.cjs             # PM2 configuration
├── vite.config.ts                   # Vite build config
├── wrangler.jsonc                   # Cloudflare config
├── tsconfig.json                    # TypeScript config
├── package.json                     # Dependencies
└── README.md                        # This file
```

---

## 🎯 Phase 1 Status (Foundation)

### ✅ Completed Features

#### **Frontend Pages**
- ✅ Home Page (Hero, Features, Stats)
- ✅ Explore Barbers Page (Search & Filter)
- ✅ For Barbers Page (Pricing Plans)
- ✅ 404 Error Page
- ✅ Responsive Navigation

#### **Backend API**
- ✅ Health Check Endpoint (`/api/health`)
- ✅ Get All Barbers (`/api/barbers`)
- ✅ Get Barber by ID (`/api/barbers/:id`)

#### **Infrastructure**
- ✅ Hono + Cloudflare Pages setup
- ✅ Vite build configuration
- ✅ PM2 process manager
- ✅ Git repository initialized
- ✅ Static assets serving

### 🔄 In Progress
- 🟡 Database setup (D1 migrations)
- 🟡 Authentication system (JWT)
- 🟡 Booking system

### ⏳ Pending Features
- ⏳ Payment integration (Midtrans/Xendit)
- ⏳ Loyalty program
- ⏳ AI Virtual Try-On
- ⏳ WhatsApp notifications
- ⏳ Analytics dashboard

---

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Cloudflare account (for deployment)
- PM2 globally installed (for sandbox)

### Installation

1. **Clone Repository**
```bash
git clone https://github.com/Estes786/barber-dgital-empire.1.git
cd barber-dgital-empire.1
```

2. **Install Dependencies**
```bash
npm install
```

3. **Build Project**
```bash
npm run build
```

4. **Run Development Server (Sandbox)**
```bash
# Clean port first
npm run clean-port

# Start with PM2
pm2 start ecosystem.config.cjs

# Check logs
pm2 logs barbershop-dna --nostream

# Test
curl http://localhost:3000
```

5. **Local Development (Outside Sandbox)**
```bash
npm run dev
```

---

## 📡 API Endpoints

### Health Check
```
GET /api/health
Response: { status: 'ok', service: 'Barbershop DNA API', timestamp: '...' }
```

### Get All Barbers
```
GET /api/barbers
Response: { success: true, data: [...] }
```

### Get Barber by ID
```
GET /api/barbers/:id
Response: { success: true, data: { ... } }
```

---

## 🎨 Frontend Features

### Pages Available
- `/` - Home Page (Hero + Features)
- `/explore` - Browse Barbers
- `/for-barbers` - Pricing Plans
- `/login` - Login (coming soon)
- `/register` - Registration (coming soon)

### JavaScript Utilities
```javascript
// Available via window.BarbershopDNA
BarbershopDNA.getBarbers()        // Fetch all barbers
BarbershopDNA.getBarberById(id)   // Fetch specific barber
BarbershopDNA.showToast(msg)      // Show notification
BarbershopDNA.formatCurrency(amt) // Format to IDR
```

---

## 🔧 npm Scripts

```bash
# Development
npm run dev                # Vite dev server
npm run dev:sandbox        # Wrangler dev (sandbox)
npm run dev:d1             # With D1 database

# Build & Deploy
npm run build              # Build for production
npm run preview            # Preview production build
npm run deploy             # Deploy to Cloudflare
npm run deploy:prod        # Deploy to production

# Database (when configured)
npm run db:migrate:local   # Apply migrations locally
npm run db:migrate:prod    # Apply migrations to production
npm run db:seed            # Seed test data
npm run db:reset           # Reset local database

# Utilities
npm run clean-port         # Kill port 3000
npm run test               # Test with curl
npm run git:status         # Git status
```

---

## 🌐 URLs

### Development
- **Local**: `http://localhost:3000`
- **Health Check**: `http://localhost:3000/api/health`

### Production (After Deployment)
- **Live Site**: `https://barbershop-dna.pages.dev` (coming soon)
- **API**: `https://barbershop-dna.pages.dev/api`

### Repository
- **GitHub**: https://github.com/Estes786/barber-dgital-empire.1

---

## 📋 Data Models (Planned)

### Users Table
- `id` (Primary Key)
- `email` (Unique)
- `password_hash`
- `role` (customer/barber/admin)
- `full_name`
- `phone`
- `created_at`

### Barbers Table
- `id` (Primary Key)
- `user_id` (Foreign Key)
- `business_name`
- `location`
- `rating`
- `subscription_tier`
- `is_active`

### Bookings Table
- `id` (Primary Key)
- `customer_id` (Foreign Key)
- `barber_id` (Foreign Key)
- `service_id` (Foreign Key)
- `booking_date`
- `status`
- `total_amount`

---

## 🎯 Business Model

### For Customers
- ✅ Free registration & browsing
- ✅ Online booking 24/7
- ✅ Loyalty rewards program
- ✅ Digital payment options

### For Barbers (SaaS)
- **Free**: 10 bookings/month, basic features
- **Starter**: Rp 199K/month, 100 bookings, loyalty program
- **Professional**: Rp 499K/month, unlimited, AI features
- **Enterprise**: Custom pricing, white-label, API access

### Transaction Fees
- 2.9% + Rp 5,000 per booking
- Year 1 Target: 500 barbers
- Year 3 Target: 5,000 barbers

---

## 🎨 Design System

### Colors
- **Gold**: `#FFD700` (Primary accent)
- **Black**: `#1a1a1a` (Main text)
- **Red**: `#DC2626` (CTA buttons)

### Typography
- System fonts (optimized for performance)
- Responsive sizing with clamp()

### Icons
- Font Awesome 6.4.0 (CDN)

---

## 🔐 Environment Variables

Create `.dev.vars` for local development:
```bash
DATABASE_ID=your-d1-database-id
KV_NAMESPACE_ID=your-kv-id
R2_BUCKET_NAME=your-r2-bucket
JWT_SECRET=your-secret-key
```

---

## 🚀 Deployment Guide

### 1. Create Cloudflare Database (Optional)
```bash
npx wrangler d1 create barbershop-dna-production
# Copy database_id to wrangler.jsonc
```

### 2. Build Project
```bash
npm run build
```

### 3. Deploy to Cloudflare Pages
```bash
npm run deploy:prod
```

---

## 📈 Recommended Next Steps

1. **Database Setup**
   - Create D1 database
   - Design schema & migrations
   - Seed initial data

2. **Authentication System**
   - JWT-based auth
   - User/Barber registration
   - Login/logout endpoints

3. **Booking System**
   - Create booking flow
   - Calendar integration
   - Status management

4. **Payment Integration**
   - Midtrans or Xendit
   - Transaction logging
   - Payment confirmation

5. **Testing & Optimization**
   - Unit tests
   - Performance optimization
   - SEO improvements

---

## 🤝 Contributing

This is a private project for Barbershop DNA development.

---

## 📄 License

MIT License - See LICENSE file for details

---

## 📞 Contact

- **Developer**: Estes786
- **Repository**: https://github.com/Estes786/barber-dgital-empire.1
- **Email**: estes786@gmail.com

---

## 🎉 Acknowledgments

Built with passion for Indonesian barbershop community! 🇮🇩💪

**Last Updated**: January 20, 2026
**Version**: 1.0.0 (Phase 1 Foundation)
