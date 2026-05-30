const sampleProfiles = [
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

const sampleReadings = [
  ...Array.from({ length: 12 }, (_, i) => ({
    industryId: 'industry-001',
    timestamp: new Date(Date.now() - i * 1000 * 60 * 60 * 6),
    metrics: {
      co2: 680 + i * 2,
      so2: 28 + i * 0.5,
      no2: 16 + i * 0.4,
      pm25: 22 + i * 0.8,
      pm10: 44 + i * 1.1
    },
    location: { lat: 40.7128, lng: -74.006, zone: 'Zone A' }
  })),
  ...Array.from({ length: 10 }, (_, i) => ({
    industryId: 'industry-002',
    timestamp: new Date(Date.now() - i * 1000 * 60 * 60 * 8),
    metrics: {
      co2: 120 + i * 1.2,
      so2: 8 + i * 0.2,
      no2: 6 + i * 0.15,
      pm25: 10 + i * 0.3,
      pm10: 18 + i * 0.5
    },
    location: { lat: 34.0522, lng: -118.2437, zone: 'Zone B' }
  }))
];

const sampleCredits = [
  {
    industryId: 'industry-001',
    period: '2026-04',
    emissions: { co2: 700, so2: 30, no2: 18, pm25: 24, pm10: 46 },
    creditsEarned: 420,
    creditsUsed: 0,
    status: 'active'
  },
  {
    industryId: 'industry-002',
    period: '2026-04',
    emissions: { co2: 130, so2: 9, no2: 7, pm25: 12, pm10: 20 },
    creditsEarned: 820,
    creditsUsed: 0,
    status: 'active'
  }
];

const getProfile = (industryId) => sampleProfiles.find((item) => item.industryId === industryId) || null;

const getLatestReading = (industryId) => {
  const readings = sampleReadings.filter((item) => item.industryId === industryId);
  if (!readings.length) return null;
  return readings.sort((a, b) => b.timestamp - a.timestamp)[0];
};

const getAverages = (industryId) => {
  const readings = sampleReadings.filter((item) => item.industryId === industryId);
  if (!readings.length) return null;
  const totals = readings.reduce(
    (acc, item) => {
      acc.co2 += item.metrics.co2;
      acc.so2 += item.metrics.so2;
      acc.no2 += item.metrics.no2;
      acc.pm25 += item.metrics.pm25;
      acc.pm10 += item.metrics.pm10;
      return acc;
    },
    { co2: 0, so2: 0, no2: 0, pm25: 0, pm10: 0 }
  );
  return {
    avgCo2: totals.co2 / readings.length,
    avgSo2: totals.so2 / readings.length,
    avgNo2: totals.no2 / readings.length,
    avgPm25: totals.pm25 / readings.length,
    avgPm10: totals.pm10 / readings.length,
    count: readings.length
  };
};

const getHeatmap = () => {
  const zones = sampleReadings.reduce((acc, item) => {
    const zone = item.location.zone || 'Unknown';
    if (!acc[zone]) {
      acc[zone] = { totalPm25: 0, totalCo2: 0, count: 0 };
    }
    acc[zone].totalPm25 += item.metrics.pm25;
    acc[zone].totalCo2 += item.metrics.co2;
    acc[zone].count += 1;
    return acc;
  }, {});
  return Object.entries(zones).map(([zone, stats]) => ({
    zone,
    averagePm25: stats.totalPm25 / stats.count,
    averageCo2: stats.totalCo2 / stats.count
  }));
};

const getCredits = (industryId, limit = 6) =>
  sampleCredits
    .filter((item) => item.industryId === industryId)
    .sort((a, b) => (a.period < b.period ? 1 : -1))
    .slice(0, limit);

const addReading = (payload) => {
  const record = { ...payload, timestamp: payload.timestamp ? new Date(payload.timestamp) : new Date() };
  sampleReadings.push(record);
  return record;
};

const saveCredit = (credit) => {
  sampleCredits.unshift(credit);
  return credit;
};

module.exports = {
  getProfile,
  getLatestReading,
  getAverages,
  getHeatmap,
  getCredits,
  addReading,
  saveCredit
};