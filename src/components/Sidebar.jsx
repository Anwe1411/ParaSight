import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Users, 
  Activity, 
  Compass, 
  Cpu, 
  FileText, 
  LogOut,
  Shield
} from 'lucide-react';

const Sidebar = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="sidebar-panel">
      {/* Government Portal Header */}
      <div className="d-flex align-items-center gap-2 px-2 mb-4 py-1 border-bottom border-light border-opacity-10 pb-3">
        <Shield className="text-white" size={24} />
        <div>
          <h4 className="m-0 text-white tracking-wide fw-bold" style={{ fontSize: '1.25rem' }}>ParaSight</h4>
          <small className="text-white text-opacity-70 fs-xs" style={{ fontSize: '0.72rem' }}>Parajumper Readiness Portal</small>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-grow-1">
        <NavLink 
          to="/dashboard" 
          className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
        >
          <LayoutDashboard size={18} />
          <span>Dashboard Overview</span>
        </NavLink>

        <NavLink 
          to="/parajumpers" 
          className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
        >
          <Users size={18} />
          <span>Parajumper Roster</span>
        </NavLink>

        <NavLink 
          to="/training" 
          className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
        >
          <Activity size={18} />
          <span>Training Records</span>
        </NavLink>

        <NavLink 
          to="/missions" 
          className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
        >
          <Compass size={18} />
          <span>Mission Logs</span>
        </NavLink>

        <NavLink 
          to="/predictions" 
          className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
        >
          <Cpu size={18} />
          <span>Safety Predictor</span>
        </NavLink>

        <NavLink 
          to="/reports" 
          className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
        >
          <FileText size={18} />
          <span>Reports & Analytics</span>
        </NavLink>
      </nav>

      {/* User Information and Sign Out */}
      <div className="border-top border-light border-opacity-10 pt-3 mt-auto">
        <div className="d-flex flex-column mb-3 px-2">
          <span className="text-white fw-semibold" style={{ fontSize: '0.85rem' }}>
            {user?.name || 'Administrator'}
          </span>
          <span className="text-white text-opacity-60" style={{ fontSize: '0.75rem' }}>
            {user?.role || 'Staff Officer'}
          </span>
        </div>

        <button 
          onClick={handleLogout}
          className="btn btn-outline-light w-100 d-flex align-items-center justify-content-center gap-2 py-2 fw-medium"
          style={{ 
            fontSize: '0.82rem', 
            transition: 'all 0.15s ease',
            border: '1px solid rgba(255,255,255,0.2)'
          }}
        >
          <LogOut size={14} />
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
