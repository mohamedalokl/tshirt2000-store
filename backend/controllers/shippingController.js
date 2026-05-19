const ShippingRate = require('../models/ShippingRate');

exports.getRates = async (req, res) => {
  try {
    const rates = await ShippingRate.find({ isActive: true }).sort({ governorate: 1 });
    res.json({ success: true, rates });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllRates = async (req, res) => {
  try {
    const rates = await ShippingRate.find().sort({ governorate: 1 });
    res.json({ success: true, rates });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createOrUpdateRate = async (req, res) => {
  try {
    const { governorate, price, isActive } = req.body;
    let rate = await ShippingRate.findOne({ governorate });
    if (rate) {
      rate.price = price;
      if (isActive !== undefined) rate.isActive = isActive;
      await rate.save();
    } else {
      rate = await ShippingRate.create({ governorate, price, isActive: isActive !== false });
    }
    res.json({ success: true, rate });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteRate = async (req, res) => {
  try {
    await ShippingRate.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Shipping rate deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
