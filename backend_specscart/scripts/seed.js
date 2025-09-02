import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Product } from '../src/models/productModel.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/specscart';

const sampleProducts = [
  {
    name: "iPhone 15 Pro",
    description: "Latest iPhone with advanced features and titanium design",
    price: 999.99,
    imageUrl: "https://example.com/iphone15pro.jpg",
    categories: ["smartphones", "electronics"],
    brand: "Apple",
    stockLevel: 50,
    averageRating: 4.8,
    totalRatings: 1250
  },
  {
    name: "Samsung Galaxy S24",
    description: "Premium Android smartphone with AI features",
    price: 899.99,
    imageUrl: "https://example.com/galaxys24.jpg",
    categories: ["smartphones", "electronics"],
    brand: "Samsung",
    stockLevel: 45,
    averageRating: 4.6,
    totalRatings: 980
  },
  {
    name: "MacBook Pro 16",
    description: "Professional laptop for creative work and development",
    price: 2499.99,
    imageUrl: "https://example.com/macbookpro16.jpg",
    categories: ["laptops", "electronics", "computers"],
    brand: "Apple",
    stockLevel: 30,
    averageRating: 4.9,
    totalRatings: 750
  },
  {
    name: "Dell XPS 15",
    description: "High-performance Windows laptop for professionals",
    price: 1899.99,
    imageUrl: "https://example.com/dellxps15.jpg",
    categories: ["laptops", "electronics", "computers"],
    brand: "Dell",
    stockLevel: 25,
    averageRating: 4.5,
    totalRatings: 620
  },
  {
    name: "Sony WH-1000XM5",
    description: "Premium noise-cancelling headphones",
    price: 399.99,
    imageUrl: "https://example.com/sonywh1000xm5.jpg",
    categories: ["headphones", "audio", "electronics"],
    brand: "Sony",
    stockLevel: 100,
    averageRating: 4.7,
    totalRatings: 2100
  },
  {
    name: "Bose QuietComfort 45",
    description: "Comfortable noise-cancelling headphones",
    price: 329.99,
    imageUrl: "https://example.com/bosequietcomfort45.jpg",
    categories: ["headphones", "audio", "electronics"],
    brand: "Bose",
    stockLevel: 80,
    averageRating: 4.4,
    totalRatings: 890
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB successfully');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`Inserted ${products.length} products successfully`);

    // Create text index if it doesn't exist
    await Product.collection.createIndex({
      name: 'text',
      description: 'text',
      brand: 'text',
      categories: 'text'
    });
    console.log('Text index created successfully');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
