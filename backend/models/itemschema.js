const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  pricePerDay: {
    type: Number,
    required: true,
    min: 0
  },
  category: {
    type: String,
    required: true,
    enum: ['Electronics', 'Tools', 'Sports', 'Vehicles', 'Other']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});
const Item = mongoose.model('Item', itemSchema);

module.exports = { Item };