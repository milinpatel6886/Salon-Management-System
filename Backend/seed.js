/**
 * Seed Script — run once to populate sample data
 * Usage: node seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/salon_db';

const userSchema = new mongoose.Schema({ name: String, email: String, password: String, role: String, phone: String }, { timestamps: true });
const serviceSchema = new mongoose.Schema({ name: String, category: String, price: Number, duration: Number, description: String, image: String, isActive: Boolean }, { timestamps: true });

const User = mongoose.model('User', userSchema);
const Service = mongoose.model('Service', serviceSchema);

const services = [
  { name: 'Classic Haircut', category: 'Hair', price: 499, duration: 45, description: 'Precision cut tailored to your face shape with wash and blow-dry.', image: '', isActive: true },
  { name: 'Hair Coloring', category: 'Hair', price: 1499, duration: 90, description: 'Full head color with professional ammonia-free dyes.', image: '', isActive: true },
  { name: 'Balayage Highlights', category: 'Hair', price: 2499, duration: 120, description: 'Seamless, sun-kissed highlights painted by hand for a natural look.', image: '', isActive: true },
  { name: 'Deep Conditioning Treatment', category: 'Hair', price: 799, duration: 60, description: 'Intensive moisture and repair treatment for damaged hair.', image: '', isActive: true },
  { name: 'Classic Facial', category: 'Skin', price: 999, duration: 60, description: 'Deep cleansing, exfoliation, and hydration for glowing skin.', image: '', isActive: true },
  { name: 'Anti-Aging Treatment', category: 'Skin', price: 1799, duration: 75, description: 'Advanced treatment targeting fine lines and skin firmness.', image: '', isActive: true },
  { name: 'Bridal Makeup', category: 'Makeup', price: 3999, duration: 120, description: 'Complete bridal look with long-lasting HD makeup and setting.', image: '', isActive: true },
  { name: 'Party Makeup', category: 'Makeup', price: 1499, duration: 60, description: 'Glamorous makeup for parties and special occasions.', image: '', isActive: true },
  { name: 'Manicure & Nail Art', category: 'Nails', price: 599, duration: 45, description: 'Shape, clean, polish and custom nail art design.', image: '', isActive: true },
  { name: 'Gel Pedicure', category: 'Nails', price: 799, duration: 60, description: 'Relaxing foot treatment with long-lasting gel polish finish.', image: '', isActive: true },
  { name: 'Swedish Massage', category: 'Massage', price: 1299, duration: 60, description: 'Full body relaxation massage with warm essential oils.', image: '', isActive: true },
  { name: 'Head & Scalp Massage', category: 'Massage', price: 599, duration: 30, description: 'Therapeutic scalp massage to relieve tension and promote hair growth.', image: '', isActive: true },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Create admin user
    const existingAdmin = await User.findOne({ email: 'admin@glamourstudio.com' });
    if (!existingAdmin) {
      const hashed = await bcrypt.hash('admin123', 12);
      await User.create({ name: 'Admin User', email: 'admin@glamourstudio.com', password: hashed, role: 'admin', phone: '+91 98765 00000' });
      console.log('✅ Admin user created: admin@glamourstudio.com / admin123');
    } else {
      console.log('ℹ️  Admin user already exists');
    }

    // Create sample client
    const existingClient = await User.findOne({ email: 'client@example.com' });
    if (!existingClient) {
      const hashed = await bcrypt.hash('client123', 12);
      await User.create({ name: 'Priya Sharma', email: 'client@example.com', password: hashed, role: 'client', phone: '+91 98765 43210' });
      console.log('✅ Sample client created: client@example.com / client123');
    }

    // Insert services
    const existing = await Service.countDocuments();
    if (existing === 0) {
      await Service.insertMany(services);
      console.log(`✅ ${services.length} sample services inserted`);
    } else {
      console.log(`ℹ️  Services already exist (${existing} found)`);
    }

    console.log('\n🎉 Seed complete!');
    console.log('   Admin login: admin@glamourstudio.com / admin123');
    console.log('   Client login: client@example.com / client123');
  } catch (err) {
    console.error('❌ Seed error:', err.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seed();
