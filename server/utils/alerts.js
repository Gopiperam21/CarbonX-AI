const nodemailer = require('nodemailer');

const thresholds = {
  co2: 1000,
  so2: 250,
  no2: 200,
  pm25: 75,
  pm10: 150
};

const transporter = nodemailer.createTransport({
  jsonTransport: true
});

const evaluateThresholds = (reading) => {
  const alerts = [];
  const metrics = reading.metrics;
  Object.keys(thresholds).forEach((key) => {
    if (metrics[key] > thresholds[key]) {
      alerts.push(`${key.toUpperCase()} exceeded threshold with ${metrics[key]} units.`);
    }
  });
  if (alerts.length > 0) {
    sendAlertEmail(reading.industryId, alerts);
  }
};

const sendAlertEmail = async (industryId, alerts) => {
  const mail = {
    from: 'CarbonX-AI <no-reply@carbonx.ai>',
    to: process.env.ALERT_EMAIL || 'compliance@carbonx.ai',
    subject: `Pollution threshold alert for ${industryId}`,
    text: `Threshold alerts:\n${alerts.join('\n')}`
  };
  try {
    const info = await transporter.sendMail(mail);
    console.log('Alert email sent:', info.messageId || info);
  } catch (error) {
    console.error('Failed to send alert email:', error.message);
  }
};

const initialize = () => {
  console.log('Alert engine initialized');
};

module.exports = { evaluateThresholds, initialize };
