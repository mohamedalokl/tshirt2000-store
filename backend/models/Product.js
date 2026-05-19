const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Product description is required']
  },
  price: {
    type: Number,
    required: [true, 'Product price is required'],
    min: 0
  },
  discountPrice: {
    type: Number,
    default: 0,
    min: 0
  },
  images: [{
    url: { type: String, required: true },
    publicId: { type: String }
  }],
  category: {
    type: String,
    required: [true, 'Category is required']
  },
  sizes: [{
    type: String,
    enum: ['S', 'M', 'L', 'XL', 'XXL']
  }],
  colors: [{
    name: { type: String },
    hex: { type: String }
  }],
  stock: {
    type: Number,
    required: true,
    default: 0,
    min: 0
  },
  soldCount: {
    type: Number,
    default: 0
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  featured: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

productSchema.virtual('reviews', {
  ref: 'Review',
  localField: '_id',
  foreignField: 'product'
});

productSchema.virtual('averageRating').get(function() {
  return this._averageRating || 0;
});

productSchema.virtual('reviewCount').get(function() {
  return this._reviewCount || 0;
});

productSchema.pre('save', function(next) {
  this.isAvailable = this.stock > 0;
  next();
});

module.exports = mongoose.model('Product', productSchema);
