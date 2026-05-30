const express = require('express');
const CarbonCredit = require('../models/CarbonCredit');
const dbStatus = require('../utils/dbStatus');
const fallbackData = require('../data/fallbackData');

const router = express.Router();

const computeCredits = (metrics) => {
  const baseline = metrics.co2 + metrics.so2 + metrics.no2 + metrics.pm25 + metrics.pm10;
  const creditFactor = 0.0006;
  return Math.max(0, 1000 - baseline * creditFactor);
};

router.post('/calculate', async (req, res, next) => {
  try {
    const { industryId, period, metrics } = req.body;
    const creditsEarned = computeCredits(metrics);
    const record = { industryId, period, emissions: metrics, creditsEarned, creditsUsed: 0, status: 'active' };

    if (!dbStatus.isConnected()) {
      fallbackData.saveCredit(record);
    } else {
      await CarbonCredit.create(record);
    }

    res.json({ success: true, record });
  } catch (error) {
    next(error);
  }
});

router.get('/report/:industryId/:period', async (req, res, next) => {
  try {
    const { industryId, period } = req.params;
    let report;

    if (!dbStatus.isConnected()) {
      report = fallbackData.getCredits(industryId).find((item) => item.period === period);
    } else {
      report = await CarbonCredit.findOne({ industryId, period });
    }

    if (!report) {
      return res.status(404).json({ success: false, message: 'Report not found' });
    }
    res.json({ success: true, report });
  } catch (error) {
    next(error);
  }
});

router.get('/trend/:industryId', async (req, res, next) => {
  try {
    const { industryId } = req.params;
    let trend;

    if (!dbStatus.isConnected()) {
      trend = fallbackData.getCredits(industryId, 12);
    } else {
      trend = await CarbonCredit.find({ industryId }).sort({ period: -1 }).limit(12);
    }

    res.json({ success: true, trend });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
