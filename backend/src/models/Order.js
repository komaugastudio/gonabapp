const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  // Order Identifier
  orderNumber: {
    type: String,
    unique: true,
    index: true
  },

  // Customer & Merchant
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  merchantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  driverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },

  // Order Type
  orderType: {
    type: String,
    enum: ['food', 'shop', 'service'],
    required: true
  },

  // Items
  items: [
    {
      itemId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
      },
      name: String,
      quantity: {
        type: Number,
        required: true
      },
      price: Number,
      subtotal: Number,
      notes: String
    }
  ],

  // Delivery Details
  deliveryAddress: {
    street: String,
    district: String,
    city: String,
    province: String,
    zipCode: String,
    coordinates: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: [Number]
    }
  },
  recipientName: String,
  recipientPhone: String,

  // Pricing
  subtotal: Number,
  deliveryFee: Number,
  packagingFee: Number,
  discount: Number,
  tax: Number,
  totalPrice: Number,
  promoCode: String,

  // Status
  status: {
    type: String,
    enum: [
      'pending',           // Menunggu merchant accept
      'accepted',          // Merchant accept
      'preparing',         // Sedang disiapkan
      'ready_for_pickup',  // Siap diambil driver
      'picked_up',         // Sudah diambil driver
      'on_delivery',       // Sedang diantar
      'delivered',         // Selesai diantar
      'completed',         // Selesai
      'cancelled'          // Dibatalkan
    ],
    default: 'pending'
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

  // Estimated Times
  estimatedDeliveryTime: Date,
  estimatedPrepareTime: Number, // dalam menit
  actualDeliveryTime: Date,

  // Special Requests
  specialInstructions: String,
  preferredDeliveryTime: Date,

  // Rating
  ratingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Rating'
  },

  // Cancellation
  cancelledBy: {
    type: String,
    enum: ['customer', 'merchant', 'driver', 'system']
  },
  cancellationReason: String,

  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: Date,
  deliveryStartTime: Date,
  deliveryEndTime: Date
}, { 
  timestamps: true
});

// Generate unique order number
orderSchema.pre('save', async function(next) {
  if (!this.orderNumber) {
    const count = await this.constructor.countDocuments();
    this.orderNumber = `ORD-${Date.now()}-${count + 1}`;
  }
  next();
});

// Indexes
orderSchema.index({ customerId: 1, createdAt: -1 });
orderSchema.index({ merchantId: 1, createdAt: -1 });
orderSchema.index({ driverId: 1, createdAt: -1 });
orderSchema.index({ status: 1 });
orderSchema.index({ orderNumber: 1 });
orderSchema.index({ 'deliveryAddress.coordinates': '2dsphere' });

module.exports = mongoose.model('Order', orderSchema);
