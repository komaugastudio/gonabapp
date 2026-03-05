# GOONAB - Panduan Setup dan Instalasi

Ini adalah aplikasi GoJek-like untuk Kabupaten Nabire. Panduan ini menjelaskan cara setup, menjalankan, dan mendeploy aplikasi.

## 📋 Requirements

- **Node.js** v16+ ([Download](https://nodejs.org/))
- **MongoDB** ([Download](https://www.mongodb.com/try/download/community))
- **Git** ([Download](https://git-scm.com/))
- **npm** atau **yarn**
- **Postman** (optional, untuk testing API)
- Text editor seperti VS Code

## 🚀 Quick Start (5 menit)

### 1. Install MongoDB
- Download dan install MongoDB Community Edition
- Jalankan MongoDB service:
  ```bash
  mongod
  ```

### 2. Setup Backend

```bash
# Masuk folder backend
cd backend

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env

# Edit .env dengan konfigurasi database dan API keys Anda
# (Buka file .env dalam text editor)

# Jalankan server
npm run dev
```

Server akan berjalan di: `http://localhost:5000`

### 3. Setup Frontend

```bash
# Di terminal baru, masuk folder frontend
cd frontend

# Install dependencies
npm install

# Buat .env file
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env

# Jalankan aplikasi
npm start
```

Frontend akan berjalan di: `http://localhost:3000`

## 📁 Struktur Project

```
goonab/
├── backend/
│   ├── src/
│   │   ├── app.js                 # Express app setup
│   │   ├── controllers/           # Business logic
│   │   ├── models/                # MongoDB models
│   │   ├── routes/                # API routes
│   │   ├── middleware/            # Auth, validation, etc
│   │   └── config/                # Configuration
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/                    # Static files
│   ├── src/
│   │   ├── pages/                 # React pages
│   │   ├── components/            # Reusable components
│   │   ├── services/              # API calls, socket
│   │   ├── store/                 # Redux store
│   │   ├── App.jsx                # Main app component
│   │   └── index.jsx              # Entry point
│   └── package.json
│
└── docs/                          # Documentation
```

## 🔧 API Endpoints

### Authentication

```
POST   /api/auth/register          - Register user baru
POST   /api/auth/login             - Login user
GET    /api/auth/me                - Get current user
PUT    /api/auth/profile           - Update profile
POST   /api/auth/verify-phone      - Verify nomor telepon
POST   /api/auth/logout            - Logout
```

### Rides (GoRide)

```
POST   /api/rides/request          - Request ride baru
GET    /api/rides/available-drivers - Get nearby drivers
PUT    /api/rides/:id/accept       - Accept ride (driver)
GET    /api/rides/:id              - Get ride details
PUT    /api/rides/:id/complete     - Complete ride
GET    /api/rides/my-rides         - Get user rides
PUT    /api/rides/:id/cancel       - Cancel ride
```

### Foods (GoFood)

```
GET    /api/food/restaurants       - Get restaurants
POST   /api/food/order             - Place food order
GET    /api/food/orders            - Get user orders
```

### Shop (GoShop)

```
GET    /api/shop/products          - Get products
POST   /api/shop/order             - Place shop order
GET    /api/shop/orders            - Get user orders
```

### Payments

```
POST   /api/payments               - Process payment
GET    /api/payments/:id           - Get payment details
GET    /api/payments/user/transactions - Get user transactions
```

## 🧪 Testing API dengan Postman

### 1. Register User

```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+6281234567890",
  "password": "password123",
  "passwordConfirm": "password123",
  "role": "customer"
}
```

### 2. Login

```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

Response akan berisi JWT token. Copy token untuk request berikutnya.

### 3. Get Current User (dengan Auth)

```
GET http://localhost:5000/api/auth/me
Authorization: Bearer [TOKEN_DARI_LOGIN]
```

### 4. Request Ride

```
POST http://localhost:5000/api/rides/request
Authorization: Bearer [TOKEN]
Content-Type: application/json

{
  "pickupLocation": {
    "address": "Jalan Diponegoro, Nabire",
    "latitude": -3.3644,
    "longitude": 135.4863
  },
  "dropoffLocation": {
    "address": "Bandara, Nabire",
    "latitude": -3.3450,
    "longitude": 135.5100
  },
  "vehicleType": "motorcycle",
  "passengerCount": 1,
  "notes": "Tolong cepat-cepat"
}
```

## 🚢 Docker Deployment

### Build & Run dengan Docker

```bash
# Build image
docker build -t goonab-backend ./backend/

# Run container
docker run -p 5000:5000 --env-file backend/.env goonab-backend
```

### Docker Compose

```bash
# Run semua services
docker-compose up

# Stop services
docker-compose down
```

## 📦 Production Deployment

### Deploy ke Heroku

```bash
# Login heroku
heroku login

# Create app
heroku create goonab-app

# Set environment variables
heroku config:set JWT_SECRET=your_secret_key

# Deploy
git push heroku main
```

### Deploy ke AWS

1. Buat EC2 instance (Ubuntu 20.04)
2. SSH ke instance:
   ```bash
   ssh -i your-key.pem ubuntu@your-instance-ip
   ```
3. Install dependencies:
   ```bash
   sudo apt update
   sudo apt install nodejs npm mongodb
   ```
4. Clone repository:
   ```bash
   git clone <your-repo-url>
   cd goonab/backend
   npm install
   npm start
   ```

## 🔐 Security Tips

1. **Jangan commit .env file** - Selalu gunakan .env.example
2. **Gunakan strong JWT secret** - Minimal 32 karakter random
3. **Enable HTTPS** di production
4. **Rate limiting** - Implement rate limit untuk API
5. **Input validation** - Validasi semua input user
6. **Database encryption** - Encrypt sensitive data
7. **API versioning** - Gunakan `/api/v1/`, `/api/v2/`, etc

## 📊 Database Models

### User
- name, email, phone, password
- profileImage, address, location (geospatial)
- role (customer, driver, merchant, admin)
- driverInfo, merchantInfo
- wallet, preferences
- averageRating, totalRatings

### Ride
- customerId, driverId
- pickupLocation, dropoffLocation
- vehicleType, estimatedDistance, estimatedDuration
- baseFare, perKmRate, estimatedPrice
- status (requested, accepted, in_progress, completed)
- paymentMethod, paymentStatus

### Order
- customerId, merchantId, driverId
- orderType (food, shop, service)
- items, deliveryAddress
- subtotal, deliveryFee, discount, totalPrice
- status (pending, accepted, preparing, delivered, completed)

### Payment
- userId, amount, currency
- transactionType, transactionId
- paymentMethod, status
- gatewayResponse

### Rating
- reviewerId, revieweeId
- ratingType (ride, delivery, merchant)
- rating (1-5), review, photos
- categories (cleanliness, communication, etc)

## 🐛 Troubleshooting

### Error: "Cannot find module 'mongoose'"
```bash
cd backend
npm install
```

### Error: "MongoDB connection failed"
```bash
# Pastikan MongoDB running
mongod

# Atau edit .env dengan connection string yang benar
MONGODB_URI=mongodb://localhost:27017/goonab
```

### Error: "Port 5000 already in use"
```bash
# Kill process on port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

### Frontend blank/not loading
1. Check console browser (F12) untuk error
2. Pastikan backend running: `http://localhost:5000/api/health`
3. Check .env file di frontend folder

## 📚 Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [React Documentation](https://react.dev/)
- [Socket.io Documentation](https://socket.io/)
- [JWT Authentication](https://jwt.io/)

## 👥 Tim Support

Untuk masalah atau bantuan:
- Email: dev@goonab.id
- WhatsApp: +62 XXX XXXX XXX
- GitHub Issues: [Repository Link]

## 📄 License

MIT License - Gratis untuk penggunaan komersial

---

**Happy Coding! 🚀**
