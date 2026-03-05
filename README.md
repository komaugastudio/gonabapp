# GOONAB - GoJek Clone untuk Kabupaten Nabire

![GOONAB Logo](logo.png)

Aplikasi transportation dan delivery service untuk Kabupaten Nabire yang terinspirasi dari GoJek.

## 🎯 Fitur Utama

### 1. **GoRide** - Layanan Transportasi
- Booking kendaraan (Motor, Mobil)
- Real-time tracking GPS
- Estimasi biaya otomatis
- Rating dan review driver
- Riwayat perjalanan

### 2. **GoFood** - Layanan Delivery Makanan
- Jelajahi restoran dan warung
- Menu lengkap dengan foto
- Sistem pemesanan cepat
- Real-time tracking pesanan
- Program loyalitas dan diskon

### 3. **GoShop** - Belanja Online
- Katalog produk lokal
- Pembayaran aman
- Pengiriman cepat
- Tracking pesanan

### 4. **GoServices** - Layanan Jasa
- Cleaning service
- Plumbing
- Electrical
- Home repair

### 5. **Sistem Chat**
- Chat real-time dengan driver/merchant
- Notifikasi push
- Riwayat chat

## 📁 Struktur Project

```
goonab/
├── backend/              # API Server (Node.js/Express)
│   ├── src/
│   │   ├── controllers/  # Business logic
│   │   ├── routes/       # API routes
│   │   ├── models/       # Database models
│   │   ├── middleware/   # Authentication, validation
│   │   ├── config/       # Configuration files
│   │   └── app.js        # Express app setup
│   ├── package.json
│   └── .env             # Environment variables
│
├── frontend/            # Web/Mobile Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
└── docs/               # Dokumentasi
```

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT
- **Real-time**: Socket.io
- **Payment**: Midtrans/Xendit

### Frontend
- **Framework**: React.js
- **State Management**: Redux/Context API
- **Styling**: Tailwind CSS / Material-UI
- **Maps**: Leaflet / Google Maps API
- **Real-time**: Socket.io client

## 🚀 Quick Start

### Prerequisites
- Node.js v16+
- MongoDB
- Git

### Installation & Running

#### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env dengan konfigurasi Anda
npm run dev
```

#### Frontend Setup
```bash
cd frontend
npm install
npm start
```

Server akan berjalan di:
- **API**: http://localhost:5000
- **Frontend**: http://localhost:3000

## 👤 User Roles

1. **Pengguna (Customer)**
   - Browse dan booking layanan
   - Pembayaran
   - Rating dan review

2. **Driver**
   - Accept orders
   - Real-time navigation
   - Earnings tracking

3. **Merchant** (Food, Shop)
   - Manage menu/produk
   - Manage orders
   - Analytics

4. **Admin**
   - Dashboard statistics
   - User management
   - Verification drivers
   - Report handling

## 💳 Payment Methods
- Cash on delivery
- E-wallet (OVO, GoPay, Dana)
- Bank transfer
- Credit/Debit card

## 📱 Mobile Support
- Responsif untuk semua ukuran layar
- Progressive Web App (PWA)
- Native mobile app (React Native - fase berikutnya)

## 🔒 Security
- JWT authentication
- Password hashing (bcrypt)
- CORS protection
- Rate limiting
- Input validation & sanitization
- SSL/TLS encryption

## 📊 Database Schema

### Collections:
- `users` - Pengguna aplikasi
- `drivers` - Data driver
- `merchants` - Data merchant
- `rides` - Data perjalanan
- `orders` - Data pesanan (food, shop)
- `payments` - Transaksi
- `ratings` - Rating dan review
- `transactions` - Histori transaksi

## 🚧 Roadmap

- [x] Setup project structure
- [ ] Authentication & Authorization
- [ ] GoRide implementation
- [ ] GoFood implementation
- [ ] Payment integration
- [ ] Real-time tracking
- [ ] Chat system
- [ ] Admin dashboard
- [ ] Mobile app (React Native)
- [ ] Testing & optimization

## 👥 Tim Pengembangan

- **Project Lead**: [Nama Anda]
- **Backend Developer**: [Developer]
- **Frontend Developer**: [Developer]
- **DevOps**: [DevOps Engineer]

## 📞 Support & Contact

Untuk pertanyaan dan support:
- Email: support@goonab.id
- WhatsApp: +62 XXX XXXX XXX
- Website: goonab.id

## 📄 License

MIT License - Gratis untuk penggunaan komersial

---
**GOONAB** - Mobilitas untuk Nabire 🚗🏍️
