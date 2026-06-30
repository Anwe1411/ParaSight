import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate, useLocation, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Shield, 
  ChevronDown, 
  Menu, 
  X, 
  LogOut, 
  Calendar,
  LayoutDashboard,
  Database,
  Cpu,
  FileText,
  RefreshCw
} from 'lucide-react';

const Navbar = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Find systemType from path: /dashboard/:systemType, /records/:systemType, etc.
  const pathParts = location.pathname.split('/');
  const systemType = ['MCPS', 'AHDP'].includes(pathParts[2]) ? pathParts[2] : null;

  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [time, setTime] = useState('');

  const userRef = useRef(null);

  // Close dropdowns on outside clicks
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (userRef.current && !userRef.current.contains(e.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Close mobile menu on navigation
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  }, [location]);

  // Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const date = String(now.getDate()).padStart(2, '0');
      
      let hrs = now.getHours();
      const ampm = hrs >= 12 ? 'PM' : 'AM';
      hrs = hrs % 12;
      hrs = hrs ? hrs : 12;
      const mins = String(now.getMinutes()).padStart(2, '0');
      
      setTime(`${year}-${month}-${date} ${hrs}:${mins} ${ampm}`);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const showSystemNav = !!systemType;

  return (
    <header className="global-navbar no-print" style={{ background: '#1e3a8a', borderBottom: '2px solid #1d4ed8' }}>
      <div className="container-fluid px-4">
        <div className="d-flex align-items-center justify-content-between" style={{ height: '70px' }}>
          
          {/* Logo & Brand */}
          <div className="d-flex align-items-center gap-2">
            <Shield className="text-white" size={24} />
            <div>
              <div className="d-flex align-items-center gap-2">
                <h4 className="m-0 text-white tracking-wide fw-bold" style={{ fontSize: '1.2rem' }}>ParaSight</h4>
                {systemType && (
                  <span className="badge bg-white text-primary font-sans px-2 py-1" style={{ fontSize: '0.68rem', fontWeight: 'bold' }}>
                    {systemType} Portal
                  </span>
                )}
              </div>
              <small className="text-white text-opacity-80 d-block" style={{ fontSize: '0.68rem', marginTop: '-2px' }}>Parachute Jump Management & Analytics</small>
            </div>
          </div>

          {/* Desktop Navigation Menu (Center) - only shown when inside a system enclave */}
          {showSystemNav && (
            <nav className="d-none d-lg-flex align-items-center gap-2">
              {/* Dashboard */}
              <NavLink 
                to={`/dashboard/${systemType}`} 
                className={({ isActive }) => `px-3 py-2 text-decoration-none rounded text-tactical font-medium transition-all ${isActive ? 'bg-white text-primary' : 'text-white text-opacity-85 hover-bg-white-10'}`}
                style={{ fontSize: '0.9rem' }}
              >
                <div className="d-flex align-items-center gap-2">
                  <LayoutDashboard size={16} />
                  <span>Dashboard</span>
                </div>
              </NavLink>

              {/* Jump Records */}
              <NavLink 
                to={`/records/${systemType}`} 
                className={({ isActive }) => `px-3 py-2 text-decoration-none rounded text-tactical font-medium transition-all ${isActive ? 'bg-white text-primary' : 'text-white text-opacity-85 hover-bg-white-10'}`}
                style={{ fontSize: '0.9rem' }}
              >
                <div className="d-flex align-items-center gap-2">
                  <Database size={16} />
                  <span>Jump Records</span>
                </div>
              </NavLink>

              {/* Reports */}
              <NavLink 
                to={`/reports/${systemType}`} 
                className={({ isActive }) => `px-3 py-2 text-decoration-none rounded text-tactical font-medium transition-all ${isActive ? 'bg-white text-primary' : 'text-white text-opacity-85 hover-bg-white-10'}`}
                style={{ fontSize: '0.9rem' }}
              >
                <div className="d-flex align-items-center gap-2">
                  <FileText size={16} />
                  <span>Reports</span>
                </div>
              </NavLink>

              {/* Analytics & Future AI Placeholders */}
              <NavLink 
                to={`/analytics/${systemType}`} 
                className={({ isActive }) => `px-3 py-2 text-decoration-none rounded text-tactical font-medium transition-all ${isActive ? 'bg-white text-primary' : 'text-white text-opacity-85 hover-bg-white-10'}`}
                style={{ fontSize: '0.9rem' }}
              >
                <div className="d-flex align-items-center gap-2">
                  <Cpu size={16} />
                  <span>AI Analytics</span>
                </div>
              </NavLink>

              {/* Switch System Enclave */}
              <NavLink 
                to="/system-selection" 
                className="px-3 py-2 text-decoration-none rounded text-tactical font-medium transition-all text-white text-opacity-85 hover-bg-white-10"
                style={{ fontSize: '0.9rem' }}
              >
                <div className="d-flex align-items-center gap-2 text-warning">
                  <RefreshCw size={15} />
                  <span>Switch System</span>
                </div>
              </NavLink>
            </nav>
          )}

          {/* Time & User Account (Right) */}
          <div className="d-flex align-items-center gap-3">
            {/* Clock */}
            <div className="d-none d-xl-flex align-items-center gap-2 text-white text-opacity-80 font-sans" style={{ fontSize: '0.8rem' }}>
              <Calendar size={14} />
              <span>{time}</span>
            </div>

            {/* Secure status */}
            <div 
              className="d-none d-md-block px-3 py-1 rounded text-white text-tactical border border-white border-opacity-20"
              style={{ fontSize: '0.72rem', backgroundColor: 'rgba(255,255,255,0.06)', fontWeight: '500' }}
            >
              Secure Channel Active
            </div>

            {/* User Dropdown */}
            <div className="position-relative" ref={userRef}>
              <button 
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="btn border-0 p-0 d-flex align-items-center gap-2 bg-transparent text-white"
              >
                <div 
                  className="d-flex align-items-center justify-content-center fw-bold text-primary font-sans" 
                  style={{ width: '36px', height: '36px', borderRadius: '4px', backgroundColor: '#bfdbfe', fontSize: '0.9rem' }}
                >
                  {user?.name ? user.name.split(' ').map(n => n[0]).join('') : 'AD'}
                </div>
                <ChevronDown size={14} className="text-white text-opacity-70" />
              </button>

              {userDropdownOpen && (
                <div 
                  className="position-absolute end-0 mt-2 bg-white rounded shadow-lg border p-3 text-dark" 
                  style={{ width: '240px', zIndex: 1000 }}
                >
                  <div className="mb-3 border-bottom pb-2 font-sans">
                    <div className="fw-bold text-dark" style={{ fontSize: '0.9rem' }}>
                      {user?.name || 'Administrator'}
                    </div>
                    <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                      {user?.role || 'Staff Officer'}
                    </div>
                  </div>
                  
                  <button 
                    onClick={handleLogout}
                    className="hud-btn hud-btn-red w-100 d-flex align-items-center justify-content-center gap-2 py-2"
                    style={{ fontSize: '0.8rem' }}
                  >
                    <LogOut size={14} />
                    Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Hamburger Menu (Toggle Drawer) */}
            {showSystemNav && (
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="btn border-0 p-1 text-white d-lg-none bg-transparent"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            )}
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {showSystemNav && mobileMenuOpen && (
        <div className="d-lg-none bg-white border-top p-3 shadow-lg animate-fade-in" style={{ borderBottom: '1px solid #e2e8f0' }}>
          <div className="d-flex flex-column gap-2">
            <NavLink 
              to={`/dashboard/${systemType}`} 
              className={({ isActive }) => `d-flex align-items-center gap-2 px-3 py-2 text-decoration-none rounded text-tactical font-medium text-dark ${isActive ? 'bg-light text-primary' : ''}`}
              style={{ fontSize: '0.9rem' }}
            >
              <LayoutDashboard size={16} />
              <span>Dashboard</span>
            </NavLink>

            <NavLink 
              to={`/records/${systemType}`} 
              className={({ isActive }) => `d-flex align-items-center gap-2 px-3 py-2 text-decoration-none rounded text-tactical font-medium text-dark ${isActive ? 'bg-light text-primary' : ''}`}
              style={{ fontSize: '0.9rem' }}
            >
              <Database size={16} />
              <span>Jump Records</span>
            </NavLink>

            <NavLink 
              to={`/reports/${systemType}`} 
              className={({ isActive }) => `d-flex align-items-center gap-2 px-3 py-2 text-decoration-none rounded text-tactical font-medium text-dark ${isActive ? 'bg-light text-primary' : ''}`}
              style={{ fontSize: '0.9rem' }}
            >
              <FileText size={16} />
              <span>Reports</span>
            </NavLink>

            <NavLink 
              to={`/analytics/${systemType}`} 
              className={({ isActive }) => `d-flex align-items-center gap-2 px-3 py-2 text-decoration-none rounded text-tactical font-medium text-dark ${isActive ? 'bg-light text-primary' : ''}`}
              style={{ fontSize: '0.9rem' }}
            >
              <Cpu size={16} />
              <span>AI Analytics</span>
            </NavLink>

            <NavLink 
              to="/system-selection" 
              className="d-flex align-items-center gap-2 px-3 py-2 text-decoration-none rounded text-tactical font-medium text-warning hover-bg-light"
              style={{ fontSize: '0.9rem' }}
            >
              <RefreshCw size={15} />
              <span>Switch System</span>
            </NavLink>
          </div>
        </div>
      )}

      {/* Internal hover styling overrides */}
      <style>{`
        .hover-bg-white-10:hover {
          background-color: rgba(255, 255, 255, 0.1);
        }
        .hover-bg-light:hover {
          background-color: #f8fafc;
        }
      `}</style>
    </header>
  );
};

export default Navbar;
