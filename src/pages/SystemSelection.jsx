import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield, Compass, LogOut } from 'lucide-react';

const SystemSelection = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleSelectSystem = (systemType) => {
    navigate(`/dashboard/${systemType}`);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div 
      className="d-flex flex-column align-items-center justify-content-center min-vh-100 px-3 py-5"
      style={{
        backgroundColor: 'var(--bg-primary)',
        backgroundImage: 'radial-gradient(circle at top right, rgba(37, 99, 235, 0.05), transparent 400px), radial-gradient(circle at bottom left, rgba(30, 58, 138, 0.03), transparent 400px)'
      }}
    >
      {/* Top bar for logout */}
      <div className="position-absolute top-0 end-0 p-4 d-flex align-items-center gap-3">
        <span className="text-secondary font-sans" style={{ fontSize: '0.85rem' }}>
          Logged in as <strong className="text-dark">{user?.name || 'Administrator'}</strong>
        </span>
        <button 
          onClick={handleLogout}
          className="hud-btn hud-btn-red d-flex align-items-center gap-2 py-1 px-3"
          style={{ fontSize: '0.8rem' }}
        >
          <LogOut size={14} />
          Sign Out
        </button>
      </div>

      <div className="text-center mb-5" style={{ maxWidth: '600px' }}>
        <div className="d-inline-flex p-3 border rounded-circle bg-white mb-3 shadow-sm" style={{ borderColor: '#e2e8f0' }}>
          <Shield size={36} className="text-primary" />
        </div>
        <h1 className="text-dark fw-bold m-0 tracking-tight" style={{ fontSize: '2.2rem', color: 'var(--color-blue)' }}>
          ParaSight
        </h1>
        <p className="text-muted font-sans mt-2" style={{ fontSize: '1rem', lineHeight: '1.5' }}>
          Parachute Jump Record Management and Analytics System. Select an authorized hardware deployment system to launch the dashboard.
        </p>
      </div>

      {/* Grid of System Cards */}
      <div className="row g-4 w-100 justify-content-center" style={{ maxWidth: '850px' }}>
        {/* MCPS Card */}
        <div className="col-12 col-md-6">
          <div 
            onClick={() => handleSelectSystem('MCPS')}
            className="hud-card h-100 p-4 text-center cursor-pointer system-portal-card bg-white"
            style={{ 
              cursor: 'pointer', 
              transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
              borderWidth: '2px'
            }}
          >
            <div 
              className="mx-auto mb-4 d-flex align-items-center justify-content-center rounded-circle"
              style={{ width: '70px', height: '70px', backgroundColor: '#eff6ff', color: 'var(--color-blue-light)' }}
            >
              <Shield size={32} />
            </div>
            
            <h3 className="fw-bold mb-2 text-dark" style={{ fontSize: '1.4rem' }}>MCPS</h3>
            <span className="badge hud-badge-blue mb-3 font-sans" style={{ fontSize: '0.75rem' }}>Multi-Canopy Parachute System</span>
            
            <p className="text-muted font-sans mb-4" style={{ fontSize: '0.88rem', lineHeight: '1.6' }}>
              Access flight logs, drop altitudes, and jump histories for operatives utilizing multi-canopy deployment configurations. Monitor drop zone statistics and canopy metrics.
            </p>
            
            <button className="hud-btn hud-btn-filled w-100 py-2 mt-auto d-flex align-items-center justify-content-center gap-2">
              <Compass size={16} />
              Open MCPS Enclave
            </button>
          </div>
        </div>

        {/* AHDP Card */}
        <div className="col-12 col-md-6">
          <div 
            onClick={() => handleSelectSystem('AHDP')}
            className="hud-card h-100 p-4 text-center cursor-pointer system-portal-card bg-white"
            style={{ 
              cursor: 'pointer', 
              transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
              borderWidth: '2px'
            }}
          >
            <div 
              className="mx-auto mb-4 d-flex align-items-center justify-content-center rounded-circle"
              style={{ width: '70px', height: '70px', backgroundColor: '#eff6ff', color: 'var(--color-blue-light)' }}
            >
              <Compass size={32} />
            </div>
            
            <h3 className="fw-bold mb-2 text-dark" style={{ fontSize: '1.4rem' }}>AHDP</h3>
            <span className="badge hud-badge-blue mb-3 font-sans" style={{ fontSize: '0.75rem' }}>Advanced High Altitude Drop Platform</span>
            
            <p className="text-muted font-sans mb-4" style={{ fontSize: '0.88rem', lineHeight: '1.6' }}>
              Launch high altitude drop analysis and jumper records for advanced platforms. Analyze HALO/HAHO configurations, speeds, and deployment heights.
            </p>
            
            <button className="hud-btn hud-btn-filled w-100 py-2 mt-auto d-flex align-items-center justify-content-center gap-2">
              <Compass size={16} />
              Open AHDP Enclave
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .system-portal-card:hover {
          transform: translateY(-5px);
          border-color: var(--color-blue-light) !important;
          box-shadow: 0 10px 20px rgba(37, 99, 235, 0.08) !important;
        }
      `}</style>
    </div>
  );
};

export default SystemSelection;
