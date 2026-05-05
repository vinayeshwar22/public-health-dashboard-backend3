const mongoose = require('mongoose');

const diseaseMasterSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  category: {
    type: String   // Viral, Bacterial
  },
  description: String
}, { timestamps: true });

module.exports = mongoose.model('DiseaseMaster', diseaseMasterSchema);