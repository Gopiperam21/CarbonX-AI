const express = require('express');
const IndustryProfile = require('../models/IndustryProfile');

const router = express.Router();

router.get('/:industryId', async (req, res, next) => {
  try {
    const { industryId } = req.params;
    const profile = await IndustryProfile.findOne({ industryId });
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Industry profile not found' });
    }
    res.json({ success: true, profile });
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const profile = await IndustryProfile.create(req.body);
    res.status(201).json({ success: true, profile });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
