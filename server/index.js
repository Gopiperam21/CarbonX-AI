const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const sensorsRouter = require('./routes/sensors');
const creditsRouter = require('./routes/credits');
const aiRouter = require('./routes/ai');
const reportsRouter = require('./routes/reports');
const marketplaceRouter = require('./routes/marketplace');
const insightsRouter = require('./routes/insights');
const profilesRouter = require('./routes/profiles');
const alerts = require('./utils/alerts');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'CarbonX-AI API' });
});

app.use('/api/sensors', sensorsRouter);
app.use('/api/credits', creditsRouter);
app.use('/api/ai', aiRouter);
app.use('/api/reports', reportsRouter);
app.use('/api/marketplace', marketplaceRouter);
app.use('/api/insights', insightsRouter);
app.use('/api/profiles', profilesRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Server error', message: err.message });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`CarbonX-AI server running on port ${PORT}`);
  alerts.initialize();
});
