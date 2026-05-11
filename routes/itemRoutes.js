const express = require('express');
const router = express.Router();

const {
  createItem,
  getItems,
  searchItems
} = require('../controllers/itemController');

// CREATE
router.post('/', createItem);

// READ ALL
router.get('/', getItems);

// SEARCH
router.get('/search', searchItems);

module.exports = router;