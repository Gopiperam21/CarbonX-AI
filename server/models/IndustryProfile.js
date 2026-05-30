const mongoose = require('mongoose');

const IndustryProfileSchema = new mongoose.Schema({
  industryId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  sector: { type: String },
  location: {
    lat: Number,
    lng: Number,
    city: String,
    state: String,
    country: String
  },
  sustainabilityScore: { type: Number, default: 0 },
  complianceHistory: [
    {
      date: Date,
      note: String,
      status: String
    }
  ]
});

module.exports = mongoose.model('IndustryProfile', IndustryProfileSchema);
