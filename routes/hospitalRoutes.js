const express = require('express');
const router = express.Router();
const Hospital = require('../models/Hospital');

// GET
router.get('/', async (req, res) => {
  try {
    const data = await Hospital.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST
router.post('/', async (req, res) => {
  try {
    const newData = new Hospital(req.body);
    const saved = await newData.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;