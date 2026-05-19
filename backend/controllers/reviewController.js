const Review = require('../models/Review');

exports.createReview = async (req, res) => {
  try {
    const { productId, rating, comment } = req.body;
    const existing = await Review.findOne({ user: req.user._id, product: productId });
    if (existing) {
      existing.rating = rating;
      existing.comment = comment;
      await existing.save();
      const pop = await Review.findById(existing._id).populate('user', 'name');
      return res.json({ success: true, review: pop });
    }
    const review = await Review.create({ user: req.user._id, product: productId, rating, comment });
    const populated = await Review.findById(review._id).populate('user', 'name');
    res.status(201).json({ success: true, review: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getProductReviews = async (req, res) => {
  try {
    const mongoose = require('mongoose');
    const reviews = await Review.find({ product: req.params.id }).populate('user', 'name').sort({ createdAt: -1 });
    const stats = await Review.aggregate([
      { $match: { product: new mongoose.Types.ObjectId(req.params.id) } },
      { $group: { _id: null, avg: { $avg: '$rating' }, count: { $sum: 1 } } }
    ]);
    res.json({
      success: true, reviews,
      averageRating: stats.length > 0 ? Math.round(stats[0].avg * 10) / 10 : 0,
      totalReviews: stats.length > 0 ? stats[0].count : 0
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
