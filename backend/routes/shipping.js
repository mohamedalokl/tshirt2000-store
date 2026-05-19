const express = require('express');
const router = express.Router();
const { getRates, getAllRates, createOrUpdateRate, deleteRate } = require('../controllers/shippingController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', getRates);
router.get('/all', protect, adminOnly, getAllRates);
router.post('/', protect, adminOnly, createOrUpdateRate);
router.delete('/:id', protect, adminOnly, deleteRate);

module.exports = router;
