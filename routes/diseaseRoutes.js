const express = require('express');
const router = express.Router();
const Disease = require('../models/Disease');
const { protect, admin } = require('../middleware/authMiddleware');

// 🔹 GET (public)
router.get('/', async (req, res) => {
  try {
    const data = await Disease.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 🔹 POST (admin only)
router.post('/', protect, admin, async (req, res) => {
  try {
    const newData = new Disease(req.body);
    const saved = await newData.save();
    res.json(saved);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 🔹 UPDATE (admin only)
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const updated = await Disease.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 🔹 DELETE (admin only)
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    await Disease.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;