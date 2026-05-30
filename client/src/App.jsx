import { NavLink, Route, Routes } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import PublicPortal from './pages/PublicPortal';

function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">C</span>
          <div>
            <h1>CarbonX-AI</h1>
            <p>Next-gen carbon credit intelligence</p>
          </div>
        </div>
        <nav>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/analytics">AI Insights</NavLink>
          <NavLink to="/public">Public Portal</NavLink>
        </nav>
      </aside>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/public" element={<PublicPortal />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
