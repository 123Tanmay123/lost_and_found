const Item = require('../models/itemModel');

// CREATE item
const createItem = async (req, res) => {
  try {
    const { name, location, email, image } = req.body;

    if (!name || !location || !email) {
      return res.status(400).json({ message: 'All required fields missing' });
    }

    const item = await Item.create({
      name,
      location,
      email,
      image
    });

    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ all items
const getItems = async (req, res) => {
  try {
    const items = await Item.find().sort({ _id: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// SEARCH by name
const searchItems = async (req, res) => {
  try {
    const { name } = req.query;

    const items = await Item.find({
      name: { $regex: name, $options: 'i' } 
    });

    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createItem,
  getItems,
  searchItems
};