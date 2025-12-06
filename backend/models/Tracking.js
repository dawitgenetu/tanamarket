const mongoose = require('mongoose');

const trackingSchema = new mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      required: true,
    },
    trackingNumber: {
      type: String,
      required: true,
      unique: true,
    },
    status: {
      type: String,
      enum: ['pending', 'processing', 'shipped', 'in_transit', 'delivered'],
      default: 'pending',
    },
    location: {
      type: String,
    },
    estimatedDelivery: {
      type: Date,
    },
    history: [
      {
        status: String,
        location: String,
        timestamp: {
          type: Date,
          default: Date.now,
        },
        note: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Tracking', trackingSchema);


