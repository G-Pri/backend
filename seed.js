const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product.js');
const connectDB = require('./config/db.js');

dotenv.config();

connectDB();

const products = [
  {
    name: 'Chocolate Truffle Cake',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Cake',
    description: 'Rich and dense chocolate cake with chocolate ganache.',
    price: 25.99,
  },
  {
    name: 'Blueberry Cheesecake',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Cake',
    description: 'Creamy cheesecake topped with fresh blueberry compote.',
    price: 28.50,
  },
  {
    name: 'Butter Croissant',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f40ce88cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Pastry',
    description: 'Flaky, buttery, authentic French croissant.',
    price: 4.50,
  },
  {
    name: 'Choco Chip Cookies',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Cookies',
    description: 'Classic cookies loaded with gooey chocolate chips.',
    price: 2.99,
  },
  {
    name: 'Artisanal Sourdough Bread',
    image: 'https://images.unsplash.com/photo-1589367920969-ab8e050bfbb7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Bread',
    description: 'Freshly baked sourdough with a crisp crust.',
    price: 8.50,
  },
  {
    name: 'Red Velvet Cupcake',
    image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Cupcake',
    description: 'Moist red velvet cupcake with cream cheese frosting.',
    price: 3.50,
  },
];

const importData = async () => {
  try {
    await Product.deleteMany();
    await Product.insertMany(products);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

importData();
