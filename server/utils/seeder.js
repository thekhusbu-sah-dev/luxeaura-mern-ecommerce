import dotenv from 'dotenv';
import connectDB, { disconnectDB } from '../config/db.js';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Wishlist from '../models/Wishlist.js';
import { seedUsersAndProducts } from './seedData.js';

dotenv.config();

const importData = async () => {
  try {
    await connectDB();

    await Order.deleteMany();
    await Cart.deleteMany();
    await Wishlist.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    const count = await seedUsersAndProducts();

    console.log(`Seeded ${count} products and 2 users successfully!`);
    console.log('Admin Login: admin@luxeaura.in / Admin@123');
    console.log('Demo User:   priya@luxeaura.in / User@123');
    await disconnectDB();
    process.exit(0);
  } catch (error) {
    console.error(`Seeder Error: ${error.message}`);
    await disconnectDB();
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();
    await Order.deleteMany();
    await Cart.deleteMany();
    await Wishlist.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
    console.log('Database cleared successfully.');
    await disconnectDB();
    process.exit(0);
  } catch (error) {
    console.error(`Destroy Error: ${error.message}`);
    await disconnectDB();
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
