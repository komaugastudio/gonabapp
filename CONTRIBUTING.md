# 🎯 GOONAB - GoJek Clone untuk Kabupaten Nabire

<div align="center">

![GOONAB](logo.png)

**Aplikasi Transportasi Terintegrasi untuk Kabupaten Nabire**

[![Node.js](https://img.shields.io/badge/Node.js-16+-green)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18+-blue)](https://react.dev/)
[![MongoDB](https://img.shields.io/badge/MongoDB-5.0+-darkgreen)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)

[Fitur](#-fitur) • [Setup](#-setup) • [API](#-api-documentation) • [Deployment](#-deployment) • [Contributing](#-contributing)

</div>

---

## ✨ Fitur Utama

### 🚗 GoRide - Layanan Transportasi
- Real-time booking kendaraan (Motor, Mobil)
- Estimasi biaya otomatis
- GPS tracking real-time
- Rating dan review driver
- Riwayat perjalanan lengkap

### 🍕 GoFood - Delivery Makanan
- Browse restoran dan warung
- Menu lengkap dengan foto
- Sistem pemesanan cepat (coming soon)
- Real-time tracking pesanan
- Diskon dan promo spesial

### 🛍️ GoShop - Belanja Online
- Katalog produk lokal
- Pembayaran aman (coming soon)
- Pengiriman gratis untuk pembelian tertentu
- Customer service 24/7

### 🔧 GoServices - Layanan Jasa
- Cleaning service
- Plumbing & electrical
- Home repair services (coming soon)

### 💬 Chat Real-time
- Komunikasi dengan driver/merchant
- Notifikasi push instant
- Support team 24/7

---

## 🛠️ Tech Stack

### Backend
| Tool | Version | Purpose |
|------|---------|---------|
| **Node.js** | v16+ | Runtime |
| **Express.js** | 4.18+ | Web Framework |
| **MongoDB** | 5.0+ | Database |
| **Socket.io** | 4.5+ | Real-time Communication |
| **JWT** | 9.0+ | Authentication |
| **Bcrypt** | 2.4+ | Password Hashing |

### Frontend
| Tool | Version | Purpose |
|------|---------|---------|
| **React** | 18+ | UI Library |
| **React Router** | 6+ | Routing |
| **Axios** | 1.3+ | HTTP Client |
| **Socket.io Client** | 4.5+ | Real-time Client |
| **Tailwind CSS** | 3.2+ | Styling |
| **React Icons** | 4.7+ | Icons |

---

## 🚀 Quick Start

### Prerequisites
- Node.js v16+
- MongoDB (local atau cloud)
- Git
- npm atau yarn

### Installation (5 menit)

#### 1️⃣ Clone Repository
```bash
git clone https://github.com/yourusername/goonab.git
cd goonab
```

#### 2️⃣ Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Edit .env dengan konfigurasi Anda
nano .env

# Jalankan server
npm run dev
```

✅ Backend berjalan di: `http://localhost:5000`

#### 3️⃣ Setup Frontend

```bash
cd ../frontend

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Jalankan frontend
npm start
```

✅ Frontend berjalan di: `http://localhost:3000`

---

## 📁 Project Structure

```
goonab/
├── backend/
│   ├── src/
│   │   ├── app.js                 # Express app
│   │   ├── controllers/           # Business logic
│   │   │   ├── authController.js
│   │   │   └── rideController.js
│   │   ├── models/                # Database models
│   │   │   ├── User.js
│   │   │   ├── Ride.js
│   │   │   ├── Order.js
│   │   │   ├── Payment.js
│   │   │   └── Rating.js
│   │   ├── routes/                # API endpoints
│   │   │   ├── auth.js
│   │   │   ├── rides.js
│   │   │   ├── food.js
│   │   │   ├── shop.js
│   │   │   ├── payments.js
│   │   │   └── ratings.js
│   │   ├── middleware/            # Auth & validation
│   │   │   └── auth.js
│   │   └── config/                # Configuration
│   ├── package.json
│   ├── .env.example
│   └── Dockerfile
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/            # Reusable components
│   │   ├── pages/                 # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Home.jsx
│   │   │   └── Profile.jsx
│   │   ├── services/              # API calls
│   │   │   ├── api.js
│   │   │   └── socket.js
│   │   ├── store/                 # Redux/Context
│   │   ├── App.jsx
│   │   ├── index.jsx
│   │   └── index.css
│   ├── package.json
│   ├── .env.example
│   └── Dockerfile
│
├── docker-compose.yml             # Docker orchestration
├── .gitignore
├── package.json                   # Monorepo configuration
├── README.md                      # This file
├── SETUP.md                       # Setup guide
└── API_DOCUMENTATION.md           # API docs
```

---

## 📚 API Documentation

### Authentication Endpoints

```bash
# Register
POST /api/auth/register

# Login
POST /api/auth/login

# Get Current User
GET /api/auth/me

# Update Profile
PUT /api/auth/profile
```

### Ride Endpoints

```bash
# Request Ride
POST /api/rides/request

# Get Available Drivers
GET /api/rides/available-drivers

# Accept Ride (Driver)
PUT /api/rides/:id/accept

# Get Ride Details
GET /api/rides/:id

# Complete Ride
PUT /api/rides/:id/complete

# Get User Rides
GET /api/rides/my-rides

# Cancel Ride
PUT /api/rides/:id/cancel
```

### Food Endpoints

```bash
GET /api/food/restaurants
POST /api/food/order
GET /api/food/orders
```

### More endpoints di [API_DOCUMENTATION.md](API_DOCUMENTATION.md) 📖

---

## 🐳 Docker Deployment

### Run with Docker Compose

```bash
docker-compose up -d
```

This will start:
- MongoDB database
- Backend API (port 5000)
- Frontend (port 3000)
- Redis cache (port 6379)

---

## 🌐 Live Deployment

### Heroku

```bash
heroku login
heroku create goonab-app
git push heroku main
```

### AWS EC2

```bash
# SSH to instance
ssh -i your-key.pem ubuntu@your-ip

# Install dependencies
sudo apt update
sudo apt install nodejs npm mongodb

# Clone & deploy
git clone your-repo
cd goonab/backend
npm install
npm start
```

### DigitalOcean

```bash
# Create app.yaml
# Deploy
doctl apps create --spec app.yaml
```

---

## 🧪 Testing

### Test dengan Postman

1. Import postman collection dari `/api/postman-collection.json`
2. Set environment variable: `API_URL=http://localhost:5000`
3. Test endpoints

### Unit Testing

```bash
# Backend
cd backend
npm test

# Frontend
cd ../frontend
npm test
```

---

## 🔒 Security Features

- ✅ JWT Authentication
- ✅ Password Hashing (bcrypt)
- ✅ Input Validation & Sanitization
- ✅ CORS Protection
- ✅ Rate Limiting
- ✅ SSL/TLS Encryption
- ✅ Environment Variables
- ✅ SQL Injection Prevention

---

## 📊 Database Schema

### Collections

- **users** - User profiles & accounts
- **rides** - Ride history & tracking
- **orders** - Food & shop orders
- **payments** - Transaction records
- **ratings** - User reviews & ratings

### Relationships

```
User
  ├── Ride (1:N)
  ├── Order (1:N)
  ├── Payment (1:N)
  └── Rating (1:N)

Ride
  ├── Customer (User)
  ├── Driver (User)
  └── Payment

Order
  ├── Customer (User)
  ├── Merchant (User)
  ├── Driver (User)
  └── Payment

Rating
  ├── Reviewer (User)
  └── Reviewee (User)
```

---

## 🚧 Roadmap

- [x] Project setup & structure
- [x] Authentication system
- [x] GoRide implementation
- [ ] Payment integration (Midtrans/Stripe)
- [ ] GoFood implementation
- [ ] GoShop implementation
- [ ] Admin dashboard
- [ ] Mobile app (React Native)
- [ ] Advanced analytics
- [ ] Machine learning recommendations

---

## 📋 Environment Variables

### Backend (.env)

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/goonab
JWT_SECRET=your_secret_key_here
FRONTEND_URL=http://localhost:3000
```

Lihat [backend/.env.example](backend/.env.example) untuk semua variabel.

### Frontend (.env)

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

---

## 🤝 Contributing

Kontribusi sangat diterima! Berikut caranya:

1. **Fork** repository
2. **Create** branch fitur (`git checkout -b feature/AmazingFeature`)
3. **Commit** changes (`git commit -m 'Add AmazingFeature'`)
4. **Push** ke branch (`git push origin feature/AmazingFeature`)
5. **Open** Pull Request

### Development Guidelines

- Follow code style
- Write meaningful commits
- Update documentation
- Test your code
- No console errors/warnings

---

## 🐛 Issue Reporting

Temukan bug? Laporkan di [GitHub Issues](https://github.com/yourusername/goonab/issues)

Template:
```markdown
### Deskripsi
Jelaskan bug dengan jelas

### Langkah Reproduksi
1. Step 1
2. Step 2
3. Step 3

### Expected Behavior
Apa yang seharusnya terjadi

### Actual Behavior
Apa yang benar-benar terjadi

### Screenshots / Error Logs
Sertakan screenshot atau logs jika ada
```

---

## 📞 Support & Contact

- **Email**: support@goonab.id
- **WhatsApp**: +62 XXX XXXX XXX
- **Website**: goonab.id
- **GitHub**: [@yourusername](https://github.com/yourusername)

---

## 📄 License

This project is licensed under the **MIT License** - see [LICENSE](LICENSE) file for details.

---

## 👏 Acknowledgments

- Inspired by GoJek
- Built with ❤️ for Kabupaten Nabire
- Thanks to all contributors

---

<div align="center">

### Made with ❤️ by GOONAB Team

⭐ **Star this repo** if you find it helpful!

</div>
