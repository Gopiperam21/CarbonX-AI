const mongoose = require('mongoose');

const CarbonCreditSchema = new mongoose.Schema({
  industryId: { type: String, required: true },
  period: { type: String, required: true },
  emissions: {
    co2: Number,
    so2: Number,
    no2: Number,
    pm25: Number,
    pm10: Number
  },
  creditsEarned: { type: Number, default: 0 },
  creditsUsed: { type: Number, default: 0 },
  status: { type: String, default: 'active' }
});

module.exports = mongoose.model('CarbonCredit', CarbonCreditSchema);
