const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/rental-app';

// Item Schema
const itemSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  pricePerDay: { type: Number, required: true, min: 0 },
  category: { 
    type: String, 
    required: true, 
    enum: ['Electronics', 'Tools', 'Sports', 'Vehicles', 'Other'] 
  },
  createdAt: { type: Date, default: Date.now }
});

const Item = mongoose.model('Item', itemSchema);

// Sample Data
const sampleItems = [
  {
    name: 'Professional Power Drill',
    description: 'DeWalt 20V MAX cordless drill with 2 batteries and charger. Perfect for home renovation projects.',
    pricePerDay: 15,
    category: 'Tools'
  },
  {
    name: 'Mountain Bike - Trek Marlin 7',
    description: '29-inch wheels, 21-speed Shimano drivetrain. Great for trails and weekend adventures.',
    pricePerDay: 25,
    category: 'Sports'
  },
  {
    name: 'Canon EOS R6 DSLR Camera',
    description: 'Professional mirrorless camera with 24-105mm lens. Includes memory cards and extra batteries.',
    pricePerDay: 75,
    category: 'Electronics'
  },
  {
    name: 'Camping Tent - 4 Person',
    description: 'Waterproof family camping tent with easy setup. Includes rain fly and stakes.',
    pricePerDay: 20,
    category: 'Sports'
  },
  {
    name: 'Pressure Washer',
    description: '3000 PSI electric pressure washer. Ideal for cleaning driveways, decks, and vehicles.',
    pricePerDay: 30,
    category: 'Tools'
  },
  {
    name: 'DJI Mavic Air 2 Drone',
    description: '4K camera drone with 34-minute flight time. Includes controller and 3 batteries.',
    pricePerDay: 60,
    category: 'Electronics'
  },
  {
    name: 'Kayak - Single Person',
    description: 'Stable recreational kayak with paddle and life jacket. Great for lakes and calm rivers.',
    pricePerDay: 35,
    category: 'Sports'
  },
  {
    name: 'Ladder - 16ft Extension',
    description: 'Aluminum extension ladder with 250 lb capacity. Essential for exterior projects.',
    pricePerDay: 12,
    category: 'Tools'
  },
  {
    name: 'PlayStation 5 Console',
    description: 'Latest gaming console with 2 controllers and 5 popular games included.',
    pricePerDay: 40,
    category: 'Electronics'
  },
  {
    name: 'Carpet Cleaner',
    description: 'Bissell ProHeat carpet cleaning machine. Deep cleans carpets and upholstery.',
    pricePerDay: 25,
    category: 'Tools'
  },
  {
    name: 'Electric Scooter',
    description: 'Xiaomi Mi Electric Scooter with 18-mile range. Perfect for urban commuting.',
    pricePerDay: 28,
    category: 'Vehicles'
  },
  {
    name: 'GoPro Hero 11',
    description: 'Waterproof action camera with 5.3K video. Includes mounts and underwater housing.',
    pricePerDay: 45,
    category: 'Electronics'
  }
];

// Seed Function
async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    // Clear existing items
    await Item.deleteMany({});
    console.log('Cleared existing items');

    // Insert sample items
    const insertedItems = await Item.insertMany(sampleItems);
    console.log(`Successfully seeded ${insertedItems.length} items`);

    // Display summary
    console.log('Summary by Category:');
    const categories = await Item.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);
    
    categories.forEach(cat => {
      console.log(`   ${cat._id}: ${cat.count} items`);
    });

    console.log('\nDatabase seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

// Run seeder
seedDatabase();