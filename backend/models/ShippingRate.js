const mongoose = require('mongoose');

const shippingRateSchema = new mongoose.Schema({
  governorate: {
    type: String,
    required: [true, 'Governorate name is required'],
    unique: true,
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Shipping price is required'],
    min: 0
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('ShippingRate', shippingRateSchema);
