import { useEffect, useState } from 'react';
import { fetchMarketplace } from '../services/api';

const PublicPortal = () => {
  const [marketplace, setMarketplace] = useState([]);

  useEffect(() => {
    fetchMarketplace().then((res) => setMarketplace(res.data.marketplace)).catch(console.error);
  }, []);

  return (
    <div>
      <div className="page-card">
        <div className="page-title">
          <div>
            <h2>Public Transparency Portal</h2>
            <p>Citizen-facing pollution visibility, verified credits, and open ESG metrics.</p>
          </div>
          <button>Report concern</button>
        </div>
        <div className="highlight-box">
          <span className="label">Community access</span>
          <p className="value">Open pollution data</p>
          <span>Compare industries and verify compliance from your region.</span>
        </div>
      </div>

      <div className="page-card">
        <div className="page-title">
          <div>
            <h2>Carbon Credit Marketplace</h2>
            <p>Trusted offset projects and audited trading options.</p>
          </div>
          <span className="status-badge">Blockchain-ready</span>
        </div>
        {marketplace.length ? (
          <ul className="marketplace-list">
            {marketplace.map((item) => (
              <li key={item.id}>
                <strong>{item.name}</strong>
                <span>${item.pricePerTon.toFixed(2)} / ton</span>
                <span>Available: {item.available} tons</span>
              </li>
            ))}
          </ul>
        ) : (
          <p>Loading marketplace listings...</p>
        )}
      </div>
    </div>
  );
};

export default PublicPortal;
