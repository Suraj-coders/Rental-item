const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { Item } = require('./models/itemschema');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/rental-app';

mongoose.connect(MONGODB_URI, {})
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => console.error('MongoDB connection error:', err));



// Routes

// Get all items
app.get('/api/items', async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching items', error: error.message });
  }
});

// Get single item by ID
app.get('/api/items/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching item', error: error.message });
  }
});

// Create new item
app.post('/api/items', async (req, res) => {
  try {
    const { name, description, pricePerDay, category } = req.body;

    // Validation
    if (!name || !description || !pricePerDay || !category) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (pricePerDay < 0) {
      return res.status(400).json({ message: 'Price must be positive' });
    }

    const newItem = new Item({
      name,
      description,
      pricePerDay,
      category
    });

    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (error) {
    res.status(500).json({ message: 'Error creating item', error: error.message });
  }
});

// Update item
app.put('/api/items/:id', async (req, res) => {
  try {
    const { name, description, pricePerDay, category } = req.body;

    const updatedItem = await Item.findByIdAndUpdate(
      req.params.id,
      { name, description, pricePerDay, category },
      { new: true, runValidators: true }
    );

    if (!updatedItem) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.json(updatedItem);
  } catch (error) {
    res.status(500).json({ message: 'Error updating item', error: error.message });
  }
});

// Delete item
app.delete('/api/items/:id', async (req, res) => {
  try {
    const deletedItem = await Item.findByIdAndDelete(req.params.id);
    
    if (!deletedItem) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.json({ message: 'Item deleted successfully', item: deletedItem });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting item', error: error.message });
  }
});

// Filter items by category
app.get('/api/items/category/:category', async (req, res) => {
  try {
    const items = await Item.find({ category: req.params.category });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Error filtering items', error: error.message });
  }
});

// Filter items by price range
app.get('/api/items/price/:min/:max', async (req, res) => {
  try {
    const { min, max } = req.params;
    const items = await Item.find({
      pricePerDay: { $gte: parseFloat(min), $lte: parseFloat(max) }
    });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Error filtering items', error: error.message });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});