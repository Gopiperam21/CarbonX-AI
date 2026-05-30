const express = require('express');
const SensorReading = require('../models/SensorReading');
const IndustryProfile = require('../models/IndustryProfile');
const { evaluateThresholds } = require('../utils/alerts');
const dbStatus = require('../utils/dbStatus');
const fallbackData = require('../data/fallbackData');

const router = express.Router();

router.post('/ingest', async (req, res, next) => {
  try {
    const payload = req.body;
    let reading;

    if (!dbStatus.isConnected()) {
      reading = fallbackData.addReading(payload);
    } else {
      reading = await SensorReading.create(payload);
    }

    evaluateThresholds(reading);
    res.status(201).json({ success: true, reading });
  } catch (error) {
    next(error);
  }
});

router.get('/latest/:industryId', async (req, res, next) => {
  try {
    const { industryId } = req.params;
    let latest;

    if (!dbStatus.isConnected()) {
      latest = fallbackData.getLatestReading(industryId) ? [fallbackData.getLatestReading(industryId)] : [];
    } else {
      latest = await SensorReading.find({ industryId })
        .sort({ timestamp: -1 })
        .limit(10);
    }

    res.json({ success: true, readings: latest });
  } catch (error) {
    next(error);
  }
});

router.get('/industry/:industryId', async (req, res, next) => {
  try {
    const { industryId } = req.params;

    if (!dbStatus.isConnected()) {
      const latest = fallbackData.getLatestReading(industryId);
      const profile = fallbackData.getProfile(industryId);
      const averages = fallbackData.getAverages(industryId);

      if (!latest) {
        return res.json({
          success: true,
          industryId,
          latest: {
            industryId,
            timestamp: new Date(),
            metrics: { co2: 720, so2: 34, no2: 19, pm25: 25, pm10: 48 }
          },
          averages: { avgCo2: 720, avgSo2: 34, avgNo2: 19, avgPm25: 25, avgPm10: 48, count: 0 },
          totalReadings: 0,
          profile,
          mockData: true
        });
      }

      return res.json({
        success: true,
        industryId,
        latest,
        averages: averages || {},
        totalReadings: averages?.count || 0,
        profile,
        mockData: true
      });
    }

    const latest = await SensorReading.findOne({ industryId }).sort({ timestamp: -1 });

    if (!latest) {
      const fallback = {
        industryId,
        latest: {
          industryId,
          timestamp: new Date(),
          metrics: {
            co2: 720,
            so2: 34,
            no2: 19,
            pm25: 25,
            pm10: 48
          }
        },
        averages: {
          avgCo2: 720,
          avgSo2: 34,
          avgNo2: 19,
          avgPm25: 25,
          avgPm10: 48,
          count: 0
        },
        totalReadings: 0,
        mockData: true
      };
      return res.json({ success: true, ...fallback });
    }

    const averages = await SensorReading.aggregate([
      { $match: { industryId } },
      {
        $group: {
          _id: null,
          avgCo2: { $avg: '$metrics.co2' },
          avgSo2: { $avg: '$metrics.so2' },
          avgNo2: { $avg: '$metrics.no2' },
          avgPm25: { $avg: '$metrics.pm25' },
          avgPm10: { $avg: '$metrics.pm10' },
          count: { $sum: 1 }
        }
      }
    ]);

    const profile = await IndustryProfile.findOne({ industryId });
    res.json({
      success: true,
      industryId,
      latest,
      averages: averages[0] || {},
      totalReadings: averages[0]?.count || 0,
      profile,
      mockData: false
    });
  } catch (error) {
    next(error);
  }
});

router.get('/heatmap', async (req, res, next) => {
  try {
    let raw;
    if (!dbStatus.isConnected()) {
      raw = fallbackData.getHeatmap();
    } else {
      raw = await SensorReading.aggregate([
        { $group: { _id: '$location.zone', averagePm25: { $avg: '$metrics.pm25' }, averageCo2: { $avg: '$metrics.co2' } } },
        { $project: { zone: '$_id', averagePm25: 1, averageCo2: 1, _id: 0 } }
      ]);
    }
    res.json({ success: true, heatmap: raw });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
