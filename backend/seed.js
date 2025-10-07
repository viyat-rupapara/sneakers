const mongoose = require('mongoose');
const Admin = require('./models/Admin');
const Sneaker = require('./models/Sneaker');
require('dotenv').config();

const sampleSneakers = [
  {
    name: "Air Max 270",
    brand: "Nike",
    price: 149.99,
    description: "The Nike Air Max 270 delivers visible cushioning under every step with a sleek, modern design.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    sizes: [7, 8, 9, 10, 11, 12],
    colors: ["Black", "White", "Red"],
    category: "Lifestyle",
    stock: 50,
    featured: true
  },
  {
    name: "Classic White Sneakers",
    brand: "Adidas",
    price: 89.99,
    description: "Clean and minimalist white sneakers perfect for any casual outfit.",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772",
    sizes: [6, 7, 8, 9, 10, 11],
    colors: ["White", "Cream"],
    category: "Casual",
    stock: 75,
    featured: true
  },
  {
    name: "Running Pro X",
    brand: "Puma",
    price: 129.99,
    description: "High-performance running shoes with superior cushioning and support.",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2",
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colors: ["Blue", "Black", "Gray"],
    category: "Running",
    stock: 60,
    featured: true
  },
  {
    name: "Superstar Classic",
    brand: "Adidas",
    price: 99.99,
    description: "Iconic shell-toe design that's been a streetwear staple for decades.",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa",
    sizes: [6, 7, 8, 9, 10, 11, 12],
    colors: ["White", "Black", "Navy"],
    category: "Casual",
    stock: 80,
    featured: false
  },
  {
    name: "Basketball Elite",
    brand: "Jordan",
    price: 179.99,
    description: "Premium basketball shoes with ankle support and responsive cushioning.",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a",
    sizes: [8, 9, 10, 11, 12, 13, 14],
    colors: ["Red", "Black", "White"],
    category: "Basketball",
    stock: 40,
    featured: true
  },
  {
    name: "Training Force",
    brand: "Under Armour",
    price: 109.99,
    description: "Versatile training shoes built for intense workouts and cross-training.",
    image: "https://images.unsplash.com/photo-1584735175097-719d848f8449",
    sizes: [7, 8, 9, 10, 11, 12],
    colors: ["Black", "Gray", "Orange"],
    category: "Training",
    stock: 55,
    featured: false
  },
  {
    name: "Retro Runner",
    brand: "New Balance",
    price: 119.99,
    description: "Vintage-inspired running shoes with modern comfort technology.",
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3",
    sizes: [6, 7, 8, 9, 10, 11],
    colors: ["Navy", "Gray", "Burgundy"],
    category: "Running",
    stock: 45,
    featured: false
  },
  {
    name: "Urban Street",
    brand: "Vans",
    price: 69.99,
    description: "Classic skate-inspired shoes perfect for everyday urban style.",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77",
    sizes: [6, 7, 8, 9, 10, 11, 12],
    colors: ["Black", "White", "Checkered"],
    category: "Casual",
    stock: 90,
    featured: false
  }
];

const createAdminAndProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Create Admin
    const existingAdmin = await Admin.findOne({ username: 'admin' });
    if (!existingAdmin) {
      const admin = new Admin({
        username: 'admin',
        password: 'admin123',
        email: 'admin@sneakers.com'
      });
      await admin.save();
      console.log('✅ Admin created successfully!');
      console.log('Username: admin');
      console.log('Password: admin123');
    } else {
      console.log('ℹ️  Admin already exists');
    }

    // Create Sample Sneakers
    const existingSneakers = await Sneaker.countDocuments();
    if (existingSneakers === 0) {
      await Sneaker.insertMany(sampleSneakers);
      console.log(`✅ ${sampleSneakers.length} sample sneakers added!`);
    } else {
      console.log(`ℹ️  Database already has ${existingSneakers} sneakers`);
    }

    console.log('\n🎉 Database seeding completed!');
    console.log('\n📝 Next Steps:');
    console.log('1. Start backend: cd backend && npm start');
    console.log('2. Start frontend: cd frontend && npm start');
    console.log('3. Visit: http://localhost:3000');
    console.log('4. Admin login: http://localhost:3000/admin/login');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

createAdminAndProducts();
