const forecastEmissions = (history = []) => {
  const nextWeek = history.slice(-7).reduce((sum, item) => sum + (item.emissions?.co2 || 0), 0) / Math.max(history.slice(-7).length, 1);
  return {
    nextDay: {
      co2: Math.max(0, nextWeek * 0.98),
      pm25: Math.max(0, (history.slice(-7).reduce((sum, item) => sum + (item.emissions?.pm25 || 0), 0) / Math.max(history.slice(-7).length, 1)) * 0.99)
    },
    nextMonth: {
      co2: Math.max(0, nextWeek * 1.05),
      pm25: Math.max(0, (history.slice(-30).reduce((sum, item) => sum + (item.emissions?.pm25 || 0), 0) / Math.max(history.slice(-30).length, 1)) * 1.1)
    }
  };
};

module.exports = { forecastEmissions };
