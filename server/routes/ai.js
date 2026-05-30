const express = require('express');
const geminiClient = require('../utils/geminiClient');
const predictiveAnalytics = require('../utils/predictiveAnalytics');

const router = express.Router();

router.post('/recommendations', async (req, res, next) => {
  try {
    const { industryId, sector, metrics } = req.body;
    const suggestions = await geminiClient.generateRecommendations({ industryId, sector, metrics });
    res.json({ success: true, suggestions });
  } catch (error) {
    next(error);
  }
});

router.post('/forecast', async (req, res, next) => {
  try {
    const { industryId, history } = req.body;
    const forecast = predictiveAnalytics.forecastEmissions(history);
    res.json({ success: true, forecast });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
