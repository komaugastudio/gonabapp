const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  // Payment Identifier
  transactionId: {
    type: String,
    unique: true,
    index: true
  },

  // User
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  // Transaction Details
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'IDR'
  },

  // Transaction Type
  transactionType: {
    type: String,
    enum: [
      'ride',
      'food_order',
      'shop_order',
      'service',
      'wallet_topup',
      'refund',
      'commission',
      'withdrawal'
    ],
    required: true
  },

  // Related References
  rideId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Ride'
  },
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order'
  },
  invoiceId: String,

  // Payment Method
  paymentMethod: {
    type: String,
    enum: ['cash', 'wallet', 'card', 'bank_transfer', 'ewallet'],
    required: true
  },

  // Card Details (if applicable)
  cardDetails: {
    last4: String,
    brand: String,
    expiryMonth: Number,
    expiryYear: Number
  },

  // E-wallet Details
  ewalletProvider: String, // OVO, GoPay, Dana, etc

  // Bank Transfer Details
  bankDetails: {
    bankName: String,
    accountNumber: String,
    accountHolder: String,
    bankCode: String
  },

  // Status
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed', 'refunded'],
    default: 'pending'
  },

  // Gateway Response
  gatewayResponse: {
    statusCode: String,
    message: String,
    reference: String
  },

  // Additional Details
  description: String,
  notes: String,

  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: Date,
  completedAt: Date,
  failedAt: Date
}, { 
  timestamps: true
});

// Generate unique transaction ID
paymentSchema.pre('save', async function(next) {
  if (!this.transactionId) {
    const count = await this.constructor.countDocuments();
    this.transactionId = `TXN-${Date.now()}-${count + 1}`;
  }
  next();
});

// Indexes
paymentSchema.index({ userId: 1, createdAt: -1 });
paymentSchema.index({ transactionId: 1 });
paymentSchema.index({ status: 1 });
paymentSchema.index({ transactionType: 1 });

module.exports = mongoose.model('Payment', paymentSchema);
