// Seeds the database with sample users, merchants, categories, and services.
// Run with: npm run seed
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Merchant = require('../models/Merchant');
const Service = require('../models/Service');
const Category = require('../models/Category');

const seed = async () => {
  await connectDB();

  await Promise.all([
    User.deleteMany({}),
    Merchant.deleteMany({}),
    Service.deleteMany({}),
    Category.deleteMany({}),
  ]);

  const categories = await Category.insertMany([
    { name: 'Home Cleaning', slug: 'home-cleaning', icon: 'sparkles' },
    { name: 'Plumbing', slug: 'plumbing', icon: 'wrench' },
    { name: 'Electrical', slug: 'electrical', icon: 'bolt' },
    { name: 'Salon & Spa', slug: 'salon-spa', icon: 'scissors' },
    { name: 'Appliance Repair', slug: 'appliance-repair', icon: 'tool' },
  ]);

  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@servicehub.com',
    password: 'admin123',
    role: 'admin',
  });

  const customer = await User.create({
    name: 'Jane Customer',
    email: 'customer@servicehub.com',
    password: 'customer123',
    role: 'customer',
  });

  const merchantUser = await User.create({
    name: 'Sam Merchant',
    email: 'merchant@servicehub.com',
    password: 'merchant123',
    role: 'merchant',
  });

  const merchant = await Merchant.create({
    userId: merchantUser._id,
    businessName: 'Sam Home Services',
    description: 'Reliable home cleaning and repair services.',
    category: 'Home Cleaning',
    city: 'Surat',
    state: 'Gujarat',
    isApproved: true,
    rating: 4.5,
  });

  await Service.insertMany([
    {
      merchantId: merchant._id,
      title: 'Deep Home Cleaning',
      description: 'Thorough top-to-bottom cleaning for your entire home.',
      price: 49.99,
      duration: 120,
      category: 'Home Cleaning',
    },
    {
      merchantId: merchant._id,
      title: 'Leaky Faucet Repair',
      description: 'Fast, professional fix for dripping or leaking faucets.',
      price: 29.99,
      duration: 45,
      category: 'Plumbing',
    },
  ]);

  console.log('Seed data inserted successfully:');
  console.log(`  Admin login:    ${admin.email} / admin123`);
  console.log(`  Customer login: ${customer.email} / customer123`);
  console.log(`  Merchant login: ${merchantUser.email} / merchant123`);
  console.log(`  Categories: ${categories.length}`);

  mongoose.connection.close();
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
