const express = require('express');
const router = express.Router();
const Sneaker = require('../models/Sneaker');

// GET all sneakers
router.get('/', async (req, res) => {
  try {
    const sneakers = await Sneaker.find().sort({ createdAt: -1 });
    res.json(sneakers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET featured sneakers
router.get('/featured', async (req, res) => {
  try {
    const sneakers = await Sneaker.find({ featured: true }).limit(6);
    res.json(sneakers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET single sneaker by ID
router.get('/:id', async (req, res) => {
  try {
    const sneaker = await Sneaker.findById(req.params.id);
    if (!sneaker) {
      return res.status(404).json({ message: 'Sneaker not found' });
    }
    res.json(sneaker);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// CREATE new sneaker (Admin only)
router.post('/', async (req, res) => {
  const sneaker = new Sneaker(req.body);
  try {
    const newSneaker = await sneaker.save();
    res.status(201).json(newSneaker);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE sneaker (Admin only)
router.put('/:id', async (req, res) => {
  try {
    const sneaker = await Sneaker.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!sneaker) {
      return res.status(404).json({ message: 'Sneaker not found' });
    }
    res.json(sneaker);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE sneaker (Admin only)
router.delete('/:id', async (req, res) => {
  try {
    const sneaker = await Sneaker.findByIdAndDelete(req.params.id);
    if (!sneaker) {
      return res.status(404).json({ message: 'Sneaker not found' });
    }
    res.json({ message: 'Sneaker deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
