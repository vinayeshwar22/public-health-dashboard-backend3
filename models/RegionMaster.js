const mongoose = require('mongoose');

const regionSchema = new mongoose.Schema({
  country: {
    type: String,
    required: true
  },
  state: {
    type: String,
    required: true
  },
  district: {
    type: String,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('RegionMaster', regionSchema);