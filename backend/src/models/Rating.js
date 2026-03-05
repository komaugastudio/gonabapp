const mongoose = require('mongoose');

const ratingSchema = new mongoose.Schema({
  // Reviewer & Reviewee
  reviewerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  revieweeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  // Type
  ratingType: {
    type: String,
    enum: ['ride', 'delivery', 'merchant'],
    required: true
  },

  // Related Order/Ride
  rideId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Ride'
  },
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order'
  },

  // Rating Details
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  review: String,

  // Specific Ratings (for detailed feedback)
  categories: {
    cleanliness: Number,
    communication: Number,
    driving: Number,
    punctuality: Number,
    quality: Number
  },

  // Photos
  photos: [String], // URLs dari cloudinary

  // Issues/Complaints
  issues: [
    {
      type: String,
      enum: [
        'not_arrived', 'rude_behavior', 'dirty_vehicle',
        'item_missing', 'item_damaged', 'wrong_order',
        'late_delivery', 'cold_food', 'other'
      ]
    }
  ],

  // Response
  response: {
    message: String,
    respondedAt: Date,
    respondedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },

  // Status
  isVerified: {
    type: Boolean,
    default: false
  },

  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: Date
}, { 
  timestamps: true
});

// Prevent duplicate ratings
ratingSchema.index({ reviewerId: 1, revieweeId: 1, rideId: 1 }, { unique: true, sparse: true });
ratingSchema.index({ reviewerId: 1, revieweeId: 1, orderId: 1 }, { unique: true, sparse: true });
ratingSchema.index({ revieweeId: 1, createdAt: -1 });

module.exports = mongoose.model('Rating', ratingSchema);
