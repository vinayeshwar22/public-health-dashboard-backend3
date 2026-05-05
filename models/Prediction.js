const mongoose = require('mongoose');

const predictionSchema = new mongoose.Schema({
  disease: String,

  region: {
    state: String,
    district: String
  },

  currentCases: Number,
  predictedCases: Number,
  growthRate: Number,

  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Prediction', predictionSchema);