const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  // Basic Info
  name: {
    type: String,
    required: [true, 'Nama harus diisi'],
    trim: true,
    minlength: 3
  },
  email: {
    type: String,
    required: [true, 'Email harus diisi'],
    unique: true,
    lowercase: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Email tidak valid']
  },
  phone: {
    type: String,
    required: [true, 'Nomor telepon harus diisi'],
    unique: true,
    match: [/^(\+62|0)[0-9]{9,12}$/, 'Nomor telepon tidak valid']
  },
  password: {
    type: String,
    required: [true, 'Password harus diisi'],
    minlength: 6,
    select: false
  },

  // Profile
  profileImage: String,
  address: {
    street: String,
    district: String,
    city: String,
    province: String,
    zipCode: String
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: [Number] // [longitude, latitude]
  },

  // Account Details
  role: {
    type: String,
    enum: ['customer', 'driver', 'merchant', 'admin'],
    default: 'customer'
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  verificationCode: String,
  verificationCodeExpire: Date,

  // Driver Specific
  driverInfo: {
    licenseNumber: String,
    licenseExpiry: Date,
    vehicleType: {
      type: String,
      enum: ['motorcycle', 'car']
    },
    vehicleNumber: String,
    vehicleBrand: String,
    insurance: String,
    insuranceExpiry: Date,
    bankAccount: String,
    bankName: String,
    bankAccountHolder: String,
    isVerifiedDriver: Boolean
  },

  // Merchant Specific
  merchantInfo: {
    storeName: String,
    storeDescription: String,
    bankAccount: String,
    bankName: String,
    bankAccountHolder: String,
    isVerifiedMerchant: Boolean,
    ratings: {
      type: Number,
      default: 0
    }
  },

  // Wallet & Balance
  wallet: {
    balance: {
      type: Number,
      default: 0
    },
    topUpHistory: [
      {
        amount: Number,
        date: Date,
        method: String
      }
    ]
  },

  // Settings
  preferences: {
    language: {
      type: String,
      default: 'id'
    },
    currency: {
      type: String,
      default: 'IDR'
    },
    notifications: {
      push: { type: Boolean, default: true },
      email: { type: Boolean, default: true },
      sms: { type: Boolean, default: true }
    }
  },

  // Ratings
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  totalRatings: {
    type: Number,
    default: 0
  },

  // Account Status
  isActive: {
    type: Boolean,
    default: true
  },
  isBlocked: {
    type: Boolean,
    default: false
  },
  blockReason: String,

  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: Date,
  lastLogin: Date
}, { 
  timestamps: true,
  toJSON: { virtuals: true }
});

// Geospatial index untuk location-based queries
userSchema.index({ location: '2dsphere' });

// Hash password sebelum save
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

// Method untuk compare password
userSchema.methods.comparePassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Hide sensitive data
userSchema.methods.toJSON = function() {
  const obj = this.toObject();
  delete obj.password;
  delete obj.verificationCode;
  delete obj.driverInfo?.bankAccount;
  delete obj.merchantInfo?.bankAccount;
  return obj;
};

module.exports = mongoose.model('User', userSchema);
