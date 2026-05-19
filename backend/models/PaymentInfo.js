const mongoose = require('mongoose');

const paymentInfoSchema = new mongoose.Schema({
  vodafoneCashNumber: {
    type: String,
    default: ''
  },
  vodafoneCashName: {
    type: String,
    default: ''
  },
  instaPayNumber: {
    type: String,
    default: ''
  },
  instaPayName: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('PaymentInfo', paymentInfoSchema);
