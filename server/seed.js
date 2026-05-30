const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const SensorReading = require('./models/SensorReading');
const IndustryProfile = require('./models/IndustryProfile');
const CarbonCredit = require('./models/CarbonCredit');

dotenv.config();

const seed = async () => {
  await connectDB();

  await IndustryProfile.deleteMany({});
  await SensorReading.deleteMany({});
  await CarbonCredit.deleteMany({});

  const profiles = [
    {
      industryId: 'industry-001',
      name: 'GreenSteel Works',
      sector: 'steel manufacturing',
      location: { lat: 40.7128, lng: -74.006, city: 'New York', state: 'NY', country: 'USA' },
      sustainabilityScore: 88,
      complianceHistory: [
        { date: new Date('2026-01-15'), note: 'Minor SO₂ exceedance', status: 'warning' },
        { date: new Date('2026-03-05'), note: 'Passed carbon audit', status: 'compliant' }
      ]
    },
    {
      industryId: 'industry-002',
      name: 'SolarFabrication Plant',
      sector: 'renewables',
      location: { lat: 34.0522, lng: -118.2437, city: 'Los Angeles', state: 'CA', country: 'USA' },
      sustainabilityScore: 94,
      complianceHistory: [
        { date: new Date('2026-02-10'), note: 'Energy efficiency upgrade completed', status: 'compliant' }
      ]
    }
  ];

  const readings = [];
  for (let i = 0; i < 12; i += 1) {
    readings.push({
      industryId: 'industry-001',
      timestamp: new Date(Date.now() - i * 1000 * 60 * 60 * 6),
      metrics: { co2: 680 + i * 2, so2: 28 + i * 0.5, no2: 16 + i * 0.4, pm25: 22 + i * 0.8, pm10: 44 + i * 1.1 },
      location: { lat: 40.7128, lng: -74.006, zone: 'Zone A' }
    });
  }
  for (let i = 0; i < 10; i += 1) {
    readings.push({
      industryId: 'industry-002',
      timestamp: new Date(Date.now() - i * 1000 * 60 * 60 * 8),
      metrics: { co2: 120 + i * 1.2, so2: 8 + i * 0.2, no2: 6 + i * 0.15, pm25: 10 + i * 0.3, pm10: 18 + i * 0.5 },
      location: { lat: 34.0522, lng: -118.2437, zone: 'Zone B' }
    });
  }

  const credits = [
    { industryId: 'industry-001', period: '2026-04', emissions: { co2: 700, so2: 30, no2: 18, pm25: 24, pm10: 46 }, creditsEarned: 420 },
    { industryId: 'industry-002', period: '2026-04', emissions: { co2: 130, so2: 9, no2: 7, pm25: 12, pm10: 20 }, creditsEarned: 820 }
  ];

  await IndustryProfile.insertMany(profiles);
  await SensorReading.insertMany(readings);
  await CarbonCredit.insertMany(credits);

  console.log('Seed data created.');
  process.exit(0);
};

seed().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});
