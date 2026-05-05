const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  disease: String,
  region: {
    state: String,
    district: String
  },
  message: String,
  severity: {
    type: String,
    enum: ['low', 'medium', 'high']
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Alert', alertSchema);