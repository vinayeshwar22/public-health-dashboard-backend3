const mongoose = require('mongoose');

const hospitalSchema = new mongoose.Schema({
  hospitalName: {
    type: String,
    required: true
  },
  icuBeds: {
    type: Number,
    required: true
  },
  oxygenBeds: {
    type: Number,
    required: true
  },
  doctors: {
    type: Number,
    required: true
  },
  ambulances: {
    type: Number,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Hospital', hospitalSchema);