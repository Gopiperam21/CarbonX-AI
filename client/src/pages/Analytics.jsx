import { useEffect, useState } from 'react';
import { fetchAIRecommendations, fetchEmissionForecast } from '../services/api';

const Analytics = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [forecast, setForecast] = useState(null);

  useEffect(() => {
    fetchAIRecommendations({ industryId: 'industry-001', sector: 'manufacturing', metrics: { co2: 670, so2: 28, no2: 16, pm25: 20, pm10: 45 } })
      .then((res) => setRecommendations(res.data.suggestions))
      .catch(console.error);

    fetchEmissionForecast({ industryId: 'industry-001', history: [] })
      .then((res) => setForecast(res.data.forecast))
      .catch(console.error);
  }, []);

  return (
    <div>
      <div className="page-card">
        <div className="page-title">
          <div>
            <h2>AI Sustainability Advisor</h2>
            <p>Gemini-powered recommendations for emissions, energy, and compliance.</p>
          </div>
        </div>
        {recommendations.length ? (
          <ul className="insight-list">
            {recommendations.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>Loading AI insights...</p>
        )}
      </div>

      <div className="page-card">
        <div className="page-title">
          <div>
            <h2>Forecast & Trend</h2>
            <p>Predictive emissions and carbon demand for the next cycle.</p>
          </div>
          <span className="status-badge">Forecast model</span>
        </div>
        {forecast ? (
          <div className="section-grid">
            <div className="highlight-box">
              <span className="label">Tomorrow's CO₂</span>
              <p className="value">{forecast.nextDay.co2.toFixed(0)} ppm</p>
              <span>PM2.5: {forecast.nextDay.pm25.toFixed(1)} µg/m³</span>
            </div>
            <div className="highlight-box">
              <span className="label">Next month projection</span>
              <p className="value">{forecast.nextMonth.co2.toFixed(0)} ppm</p>
              <span>PM2.5: {forecast.nextMonth.pm25.toFixed(1)} µg/m³</span>
            </div>
          </div>
        ) : (
          <p>Loading forecast models...</p>
        )}
      </div>
    </div>
  );
};

export default Analytics;
