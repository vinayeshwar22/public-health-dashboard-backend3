const mongoose = require('mongoose');

const diseaseSchema = new mongoose.Schema(
  {
    disease: {
      type: String,
      required: true // COVID, Dengue, Malaria
    },

    region: {
      country: {
        type: String,
        default: 'India'
      },
      state: {
        type: String,
        required: true
      },
      district: {
        type: String,
        required: true
      }
    },

    stats: {
      cases: {
        type: Number,
        required: true
      },
      recovered: {
        type: Number,
        required: true
      },
      deaths: {
        type: Number,
        required: true
      },
      active: {
        type: Number
      }
    },

    date: {
      type: Date,
      required: true
    }
  },
  { timestamps: true }
);


module.exports = mongoose.model('Disease', diseaseSchema);