const express = require('express');
const CarbonCredit = require('../models/CarbonCredit');
const IndustryProfile = require('../models/IndustryProfile');
const dbStatus = require('../utils/dbStatus');
const fallbackData = require('../data/fallbackData');

const router = express.Router();

router.get('/compliance/:industryId', async (req, res, next) => {
  try {
    const { industryId } = req.params;
    let profile;
    let credits;

    if (!dbStatus.isConnected()) {
      profile = fallbackData.getProfile(industryId);
      credits = fallbackData.getCredits(industryId, 6);
    } else {
      profile = await IndustryProfile.findOne({ industryId });
      credits = await CarbonCredit.find({ industryId }).sort({ period: -1 }).limit(6);
    }

    const report = {
      industryId,
      profile,
      credits,
      generatedAt: new Date()
    };
    res.json({ success: true, report });
  } catch (error) {
    next(error);
  }
});

router.get('/audit/:industryId', async (req, res, next) => {
  try {
    const { industryId } = req.params;
    const report = {
      industryId,
      document: `Audit summary for ${industryId} generated at ${new Date().toISOString()}`
    };
    res.json({ success: true, report });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
