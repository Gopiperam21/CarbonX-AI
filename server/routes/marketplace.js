const express = require('express');

const router = express.Router();

router.get('/credits', (req, res) => {
  res.json({
    success: true,
    marketplace: [
      { id: 'c1', name: 'Verified Wind Farm Credits', pricePerTon: 12.5, available: 1200 },
      { id: 'c2', name: 'Urban Forestry Offsets', pricePerTon: 10.0, available: 900 },
      { id: 'c3', name: 'Industrial Efficiency Credits', pricePerTon: 14.2, available: 650 }
    ]
  });
});

router.post('/trade', (req, res) => {
  const { industryId, creditId, quantity, action } = req.body;
  res.json({ success: true, transaction: { industryId, creditId, quantity, action, timestamp: new Date() } });
});

module.exports = router;
