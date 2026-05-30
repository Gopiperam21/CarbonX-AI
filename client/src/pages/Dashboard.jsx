import { useEffect, useState } from 'react';
import { fetchHeatmap, fetchIndustryEmissions, fetchComplianceReport } from '../services/api';

const sensorMetrics = [
  { label: 'CO₂', value: '712 ppm', description: 'Carbon dioxide concentration' },
  { label: 'SO₂', value: '32 ppb', description: 'Sulfur dioxide exposure' },
  { label: 'NO₂', value: '18 ppb', description: 'Nitrogen dioxide levels' },
  { label: 'PM2.5', value: '24 µg/m³', description: 'Fine particulate matter' },
  { label: 'PM10', value: '46 µg/m³', description: 'Coarse particulate matter' }
];

const Dashboard = () => {
  const [industryId, setIndustryId] = useState('industry-001');
  const [industryData, setIndustryData] = useState(null);
  const [heatmap, setHeatmap] = useState([]);
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');

  const loadIndustryData = async (id) => {
    try {
      setError('');
      const [industryRes, reportRes] = await Promise.all([
        fetchIndustryEmissions(id),
        fetchComplianceReport(id)
      ]);

      setIndustryData(industryRes.data);
      setReport(reportRes.data.report);
    } catch (err) {
      console.error(err);
      setIndustryData(null);
      setReport(null);
      setError('Unable to load industry data. Confirm the industry ID and try again.');
    }
  };

  useEffect(() => {
    fetchHeatmap().then((res) => setHeatmap(res.data.heatmap)).catch(console.error);
    loadIndustryData(industryId);
  }, []);

  return (
    <div>
      <div className="page-card">
        <div className="page-title">
          <div>
            <h2>Real-Time Emission Monitoring</h2>
            <p>Live sensor streams updated for industrial operations and urban zones.</p>
          </div>
          <button onClick={() => loadIndustryData(industryId)}>Check my emissions</button>
        </div>
        <div className="section-grid">
          <div className="highlight-box">
            <span className="label">Industry ID</span>
            <input
              value={industryId}
              onChange={(e) => setIndustryId(e.target.value)}
              style={{ width: '100%', padding: '0.85rem 1rem', borderRadius: '16px', border: '1px solid rgba(148,163,184,0.2)', background: '#020617', color: '#e2e8f0' }}
            />
          </div>
          {industryData && (
            <div className="highlight-box">
              <span className="label">Latest data points</span>
              <p className="value">{industryData.latest.metrics.co2.toFixed(0)} ppm</p>
              <span>Avg PM2.5: {industryData.averages.avgPm25?.toFixed(1) || 'N/A'} µg/m³</span>
              {industryData.mockData && <span style={{ color: '#fbbf24' }}>Sample/demo data shown until real readings are available.</span>}
            </div>
          )}
        </div>
        <div className="stats-grid">
          {sensorMetrics.map((metric) => (
            <div key={metric.label} className="stat-card">
              <strong>{metric.label}</strong>
              <p>{metric.value}</p>
              <span>{metric.description}</span>
            </div>
          ))}
        </div>
      </div>

      {error && (
        <div className="page-card">
          <span className="status-badge" style={{ background: 'rgba(248, 113, 113, 0.12)', color: '#fecaca' }}>
            {error}
          </span>
        </div>
      )}

      {industryData && (
        <div className="page-card">
          <div className="page-title">
            <div>
              <h2>Industry Self-Check</h2>
              <p>Each industry can verify its own emissions trends and compliance readiness.</p>
            </div>
            <span className="status-badge">Self audit mode</span>
          </div>
          <ul className="cards-list">
            {industryData.profile && (
              <li>
                <strong>Industry</strong>
                <span>{industryData.profile.name}</span>
              </li>
            )}
            <li>
              <strong>Latest sampling time</strong>
              <span>{new Date(industryData.latest.timestamp).toLocaleString()}</span>
            </li>
            <li>
              <strong>CO₂</strong>
              <span>{industryData.latest.metrics.co2} ppm</span>
            </li>
            <li>
              <strong>SO₂</strong>
              <span>{industryData.latest.metrics.so2} ppb</span>
            </li>
            <li>
              <strong>Average readings</strong>
              <span>{industryData.totalReadings} samples</span>
            </li>
            {industryData.mockData && (
              <li>
                <strong>Data status</strong>
                <span>Demo sample data until live sensor readings are available</span>
              </li>
            )}
          </ul>
        </div>
      )}

      <div className="page-card">
        <div className="page-title">
          <div>
            <h2>Regional Pollution Heatmap</h2>
            <p>Zone-level averages highlight hotspots and community exposure.</p>
          </div>
          <span className="status-badge">Verified by satellite</span>
        </div>
        {heatmap.length ? (
          <ul className="cards-list">
            {heatmap.map((zone) => (
              <li key={zone.zone}>
                <strong>{zone.zone}</strong>
                <span>PM2.5: {zone.averagePm25.toFixed(1)} µg/m³</span>
                <span>CO₂: {zone.averageCo2.toFixed(1)} ppm</span>
              </li>
            ))}
          </ul>
        ) : (
          <p>Loading heatmap insights...</p>
        )}
      </div>

      <div className="page-card">
        <div className="page-title">
          <div>
            <h2>Compliance Snapshot</h2>
            <p>Government-ready reporting and ESG readiness at a glance.</p>
          </div>
          <button>Download report</button>
        </div>
        {report ? (
          <div className="section-grid">
            <div className="highlight-box">
              <span className="label">Industry</span>
              <p className="value">{report.profile?.name || 'Unknown'}</p>
              <span>Location: {report.profile?.location?.city || 'N/A'}</span>
            </div>
            <div className="highlight-box">
              <span className="label">Sustainability score</span>
              <p className="value">{report.profile?.sustainabilityScore || 0}/100</p>
              <span>Status: {report.profile?.sustainabilityScore > 80 ? 'Sustainable' : 'Under review'}</span>
            </div>
          </div>
        ) : (
          <p>Loading compliance summary...</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
