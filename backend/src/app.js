const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const socketIo = require('socket.io');
const http = require('http');
require('dotenv').config();

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const rideRoutes = require('./routes/rides');
const foodRoutes = require('./routes/food');
const shopRoutes = require('./routes/shop');
const paymentRoutes = require('./routes/payments');
const ratingRoutes = require('./routes/ratings');

// Create Express app
const app = express();
const server = http.createServer(app);

// Socket.io setup
const io = socketIo(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

// =====================
// MIDDLEWARE
// =====================

// Security
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Logging
app.use(morgan('combined'));

// =====================
// DATABASE CONNECTION
// =====================

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/goonab', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✓ MongoDB connected'))
.catch(err => console.error('✗ MongoDB connection error:', err));

// =====================
// SOCKET.IO SETUP
// =====================

const users = new Map(); // Store connected users

io.on('connection', (socket) => {
  console.log(`New user connected: ${socket.id}`);

  // User online event
  socket.on('user:online', (userId) => {
    users.set(userId, socket.id);
    io.emit('user:status', { userId, status: 'online' });
  });

  // Location update for drivers
  socket.on('location:update', (data) => {
    socket.broadcast.emit('location:updated', data);
  });

  // Chat message
  socket.on('message:send', (data) => {
    io.emit('message:received', data);
  });

  // Order tracking
  socket.on('order:track', (data) => {
    socket.broadcast.emit('order:tracking', data);
  });

  // Disconnect
  socket.on('disconnect', () => {
    for (let [userId, socketId] of users.entries()) {
      if (socketId === socket.id) {
        users.delete(userId);
        io.emit('user:status', { userId, status: 'offline' });
      }
    }
    console.log(`User disconnected: ${socket.id}`);
  });
});

// =====================
// API ROUTES
// =====================

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'GOONAB API is running',
    timestamp: new Date()
  });
});

// Version
app.get('/api/version', (req, res) => {
  res.json({
    name: 'GOONAB',
    version: '1.0.0',
    description: 'GoJek Clone untuk Kabupaten Nabire'
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/rides', rideRoutes);
app.use('/api/food', foodRoutes);
app.use('/api/shop', shopRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/ratings', ratingRoutes);

// =====================
// ERROR HANDLING
// =====================

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.originalUrl
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);

  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';

  res.status(status).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { error: err })
  });
});

// =====================
// SERVER
// =====================

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║        GOONAB API Server Running       ║
║   GoJek Clone untuk Kabupaten Nabire   ║
╚════════════════════════════════════════╝

✓ Server berjalan di port ${PORT}
✓ Database: ${process.env.MONGODB_URI}
✓ Environment: ${process.env.NODE_ENV}

Endpoints:
- Health Check: GET /api/health
- API Version: GET /api/version
- Auth: /api/auth
- Users: /api/users
- Rides: /api/rides
- Food: /api/food
- Shop: /api/shop
- Payments: /api/payments
- Ratings: /api/ratings
  `);
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  server.close(() => {
    console.log('Server closed');
    mongoose.connection.close(false, () => {
      console.log('MongoDB connection closed');
      process.exit(0);
    });
  });
});

module.exports = { app, server, io };
