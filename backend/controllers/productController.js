const Product = require('../models/Product');
const Review = require('../models/Review');
const cloudinary = require('../config/cloudinary');

exports.getProducts = async (req, res) => {
  try {
    const { category, minPrice, maxPrice, size, search, sort, page = 1, limit = 12, featured } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (size) filter.sizes = { $in: Array.isArray(size) ? size : [size] };
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    if (featured === 'true') filter.featured = true;

    let sortOption = { createdAt: -1 };
    if (sort === 'price_asc') sortOption = { price: 1 };
    else if (sort === 'price_desc') sortOption = { price: -1 };
    else if (sort === 'popular') sortOption = { soldCount: -1 };
    else if (sort === 'newest') sortOption = { createdAt: -1 };

    const total = await Product.countDocuments(filter);
    const products = await Product.find(filter)
      .sort(sortOption)
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    const productsWithRatings = await Promise.all(products.map(async (product) => {
      const stats = await Review.aggregate([
        { $match: { product: product._id } },
        { $group: { _id: null, avg: { $avg: '$rating' }, count: { $sum: 1 } } }
      ]);
      const obj = product.toObject();
      obj.averageRating = stats.length > 0 ? Math.round(stats[0].avg * 10) / 10 : 0;
      obj.reviewCount = stats.length > 0 ? stats[0].count : 0;
      return obj;
    }));

    res.json({
      success: true,
      products: productsWithRatings,
      pagination: {
        current: Number(page),
        pages: Math.ceil(total / Number(limit)),
        total
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    const stats = await Review.aggregate([
      { $match: { product: product._id } },
      { $group: { _id: null, avg: { $avg: '$rating' }, count: { $sum: 1 } } }
    ]);
    const obj = product.toObject();
    obj.averageRating = stats.length > 0 ? Math.round(stats[0].avg * 10) / 10 : 0;
    obj.reviewCount = stats.length > 0 ? stats[0].count : 0;
    res.json({ success: true, product: obj });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, discountPrice, category, sizes, colors, stock, featured } = req.body;
    const images = req.files ? req.files.map(file => ({
      url: file.path,
      publicId: file.filename
    })) : [];
    const parsedSizes = typeof sizes === 'string' ? JSON.parse(sizes) : sizes;
    const parsedColors = typeof colors === 'string' ? JSON.parse(colors) : colors;
    const product = await Product.create({
      name, description, price,
      discountPrice: discountPrice || 0,
      images, category,
      sizes: parsedSizes || [],
      colors: parsedColors || [],
      stock: stock || 0,
      featured: featured === 'true' || featured === true
    });
    res.status(201).json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    const { name, description, price, discountPrice, category, sizes, colors, stock, featured, removeImages } = req.body;
    if (name) product.name = name;
    if (description) product.description = description;
    if (price !== undefined) product.price = price;
    if (discountPrice !== undefined) product.discountPrice = discountPrice;
    if (category) product.category = category;
    if (sizes) product.sizes = typeof sizes === 'string' ? JSON.parse(sizes) : sizes;
    if (colors) product.colors = typeof colors === 'string' ? JSON.parse(colors) : colors;
    if (stock !== undefined) product.stock = stock;
    if (featured !== undefined) product.featured = featured === 'true' || featured === true;

    if (removeImages) {
      const toRemove = typeof removeImages === 'string' ? JSON.parse(removeImages) : removeImages;
      for (const publicId of toRemove) {
        await cloudinary.uploader.destroy(publicId);
        product.images = product.images.filter(img => img.publicId !== publicId);
      }
    }

    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => ({
        url: file.path,
        publicId: file.filename
      }));
      product.images.push(...newImages);
    }

    await product.save();
    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    for (const image of product.images) {
      if (image.publicId) {
        await cloudinary.uploader.destroy(image.publicId);
      }
    }
    await Product.findByIdAndDelete(req.params.id);
    await Review.deleteMany({ product: req.params.id });
    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getSimilarProducts = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    const similar = await Product.find({
      category: product.category,
      _id: { $ne: product._id }
    }).limit(8);
    res.json({ success: true, products: similar });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
