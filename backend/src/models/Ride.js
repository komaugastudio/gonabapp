const mongoose = require('mongoose');

const rideSchema = new mongoose.Schema({
  // Ride Details
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  driverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },

  // Route Info
  pickupLocation: {
    address: {
      type: String,
      required: true
    },
    coordinates: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: [Number]
    }
  },
  dropoffLocation: {
    address: {
      type: String,
      required: true
    },
    coordinates: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: [Number]
    }
  },

  // Ride Details
  vehicleType: {
    type: String,
    enum: ['motorcycle', 'car'],
    required: true
  },
  estimatedDistance: Number, // dalam km
  estimatedDuration: Number, // dalam menit
  actualDistance: Number,
  actualDuration: Number,

  // Pricing
  baseFare: Number,
  perKmRate: Number,
  perMinuteRate: Number,
  estimatedPrice: Number,
  actualPrice: Number,
  discount: {
    type: Number,
    default: 0
  },
  finalPrice: Number,
  promoCode: String,

  // Status
  status: {
    type: String,
    enum: [
      'requested',      // Menunggu driver accept
      'accepted',       // Driver accept
      'driver_arrived', // Driver sudah sampai pickup
      'in_progress',    // Perjalanan dimulai
      'completed',      // Selesai
      'cancelled'       // Dibatalkan
    ],
    default: 'requested'
  },

  // Payment
  paymentMethod: {
    type: String,
    enum: ['cash', 'wallet', 'card', 'ewallet'],
    default: 'cash'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending'
  },
  transactionId: String,

  // Tracking
  routePath: [
    {
      timestamp: Date,
      coordinates: [Number]
    }
  ],
  pickupTime: Date,
  dropoffTime: Date,

  // Additional Info
  passengerCount: {
    type: Number,
    default: 1
  },
  notes: String,
  ratingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Rating'
  },
  cancelledBy: {
    type: String,
    enum: ['customer', 'driver', 'system']
  },
  cancellationReason: String,

  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: Date
}, { 
  timestamps: true
});

// Geospatial indexes
rideSchema.index({ 'pickupLocation.coordinates': '2dsphere' });
rideSchema.index({ 'dropoffLocation.coordinates': '2dsphere' });
rideSchema.index({ customerId: 1, createdAt: -1 });
rideSchema.index({ driverId: 1, createdAt: -1 });
rideSchema.index({ status: 1 });

module.exports = mongoose.model('Ride', rideSchema);
