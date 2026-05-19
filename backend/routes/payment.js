const express = require('express');
const router = express.Router();
const { getPaymentInfo, updatePaymentInfo } = require('../controllers/paymentController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', getPaymentInfo);
router.put('/', protect, adminOnly, updatePaymentInfo);

module.exports = router;
