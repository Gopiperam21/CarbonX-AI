const mongoose = require('mongoose');

const SensorReadingSchema = new mongoose.Schema({
  industryId: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  metrics: {
    co2: { type: Number, default: 0 },
    so2: { type: Number, default: 0 },
    no2: { type: Number, default: 0 },
    pm25: { type: Number, default: 0 },
    pm10: { type: Number, default: 0 },
    temperature: { type: Number, default: 0 },
    humidity: { type: Number, default: 0 }
  },
  location: {
    lat: { type: Number },
    lng: { type: Number },
    zone: { type: String }
  }
});

module.exports = mongoose.model('SensorReading', SensorReadingSchema);
