const express = require('express');
const SensorReading = require('../models/SensorReading');

const router = express.Router();

router.get('/risk/:industryId', async (req, res, next) => {
  try {
    const { industryId } = req.params;
    const readings = await SensorReading.find({ industryId }).sort({ timestamp: -1 }).limit(20);
    const avgPm25 = readings.reduce((sum, r) => sum + (r.metrics.pm25 || 0), 0) / Math.max(readings.length, 1);
    const score = Math.max(0, 100 - avgPm25);
    res.json({ success: true, riskScore: Math.round(score), status: score > 75 ? 'Sustainable' : 'Warning' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
