const express = require('express');
const router = express.Router();
const { getProducts, getProduct, createProduct, updateProduct, deleteProduct, getSimilarProducts } = require('../controllers/productController');
const { protect, adminOnly } = require('../middleware/auth');
const { uploadProductImages } = require('../middleware/upload');

router.get('/', getProducts);
router.get('/:id', getProduct);
router.get('/:id/similar', getSimilarProducts);
router.post('/', protect, adminOnly, uploadProductImages, createProduct);
router.put('/:id', protect, adminOnly, uploadProductImages, updateProduct);
router.delete('/:id', protect, adminOnly, deleteProduct);

module.exports = router;
