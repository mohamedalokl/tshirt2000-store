const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// تحميل .env من المسار الصحيح
dotenv.config({ path: path.join(__dirname, '..', '.env') });

// Models
const User = require('../models/User');
const Product = require('../models/Product');
const ShippingRate = require('../models/ShippingRate');
const PaymentInfo = require('../models/PaymentInfo');

const seedData = async () => {
  try {
    console.log("Connecting to MongoDB...");

    // ✅ مهم: استخدم MONGO_URI مش MONGODB_URI
    await mongoose.connect(process.env.MONGO_URI);

    console.log('Connected to MongoDB');

    // مسح البيانات القديمة
    await User.deleteMany({});
    await Product.deleteMany({});
    await ShippingRate.deleteMany({});
    await PaymentInfo.deleteMany({});

    // 👑 إنشاء الأدمن
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@tshirt2000.com',
      password: 'admin123456',
      phone: '01000000000',
      role: 'admin'
    });

    console.log('Admin created:', admin.email);

    // 👤 يوزر عادي
    await User.create({
      name: 'Ahmed Mohamed',
      email: 'ahmed@test.com',
      password: 'user123456',
      phone: '01111111111',
      role: 'user'
    });

    // 👕 المنتجات
    const products = [
      {
        name: 'Zamalek Home Jersey 2024/25',
        description: 'Official Zamalek SC home jersey.',
        price: 850,
        discountPrice: 699,
        category: 't-shirts',
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: [{ name: 'White', hex: '#FFFFFF' }],
        stock: 50,
        featured: true,
        images: [{ url: 'https://placehold.co/800x800', publicId: 'demo1' }]
      },
      {
        name: 'Zamalek Away Jersey',
        description: 'Official away jersey.',
        price: 850,
        discountPrice: 749,
        category: 't-shirts',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [{ name: 'Red', hex: '#E31B23' }],
        stock: 35,
        featured: true,
        images: [{ url: 'https://placehold.co/800x800', publicId: 'demo2' }]
      }
    ];

    await Product.insertMany(products);
    console.log(`${products.length} products created`);

    // 🚚 الشحن
    const shippingRates = [
      { governorate: 'القاهرة', price: 70 },
      { governorate: 'الجيزة', price: 80 },
      { governorate: 'الإسكندرية', price: 100 }
    ];

    await ShippingRate.insertMany(shippingRates);
    console.log('Shipping rates created');

    // 💳 الدفع
    await PaymentInfo.create({
      vodafoneCashNumber: '01000000000',
      vodafoneCashName: 'T-Shirt 2000 Store',
      instaPayNumber: '01000000000',
      instaPayName: 'T-Shirt 2000 Store'
    });

    console.log('Payment info created');

    console.log('\n✅ Database seeded successfully!');
    console.log('Admin: admin@tshirt2000.com / admin123456');
    console.log('User: ahmed@test.com / user123456');

    process.exit(0);

  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedData();