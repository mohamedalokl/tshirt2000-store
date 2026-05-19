const PaymentInfo = require('../models/PaymentInfo');

exports.getPaymentInfo = async (req, res) => {
  try {
    let info = await PaymentInfo.findOne();
    if (!info) {
      info = await PaymentInfo.create({});
    }
    res.json({ success: true, paymentInfo: info });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updatePaymentInfo = async (req, res) => {
  try {
    const { vodafoneCashNumber, vodafoneCashName, instaPayNumber, instaPayName } = req.body;
    let info = await PaymentInfo.findOne();
    if (!info) {
      info = new PaymentInfo();
    }
    if (vodafoneCashNumber !== undefined) info.vodafoneCashNumber = vodafoneCashNumber;
    if (vodafoneCashName !== undefined) info.vodafoneCashName = vodafoneCashName;
    if (instaPayNumber !== undefined) info.instaPayNumber = instaPayNumber;
    if (instaPayName !== undefined) info.instaPayName = instaPayName;
    await info.save();
    res.json({ success: true, paymentInfo: info });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
