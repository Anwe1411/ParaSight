import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield, Eye, EyeOff, KeyRound, Mail, X } from 'lucide-react';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotStatus, setForgotStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/system-selection');
    } catch (err) {
      setError(err.message || 'Authentication failed: Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

const handleForgotSubmit = (e) => {
  e.preventDefault();
  setForgotStatus('PENDING');
  setTimeout(() => {
    setForgotStatus(`A password reset link has been dispatched to ${forgotEmail}. Please check your secure inbox.`);
  }, 1200);
};

return (
  <div
    className="d-flex align-items-center justify-content-center min-vh-100 px-3 py-5"
    style={{
      backgroundColor: 'var(--bg-primary)'
    }}>
    <div className="w-100" style={{ maxWidth: '400px', zIndex: 10 }}>
      {/* Portal Header */}
      <div className="text-center mb-4">
        <div className="d-inline-flex p-3 border rounded-circle bg-white mb-2" style={{ borderColor: '#cbd5e1' }}>
          <Shield size={32} className="text-primary" />
        </div>
        <h2 className="text-dark font-sans fw-bold m-0" style={{ fontSize: '1.75rem', letterSpacing: '-0.5px' }}>ParaSight</h2>
        <span className="text-muted font-sans text-uppercase tracking-wider" style={{ fontSize: '0.75rem', fontWeight: '500' }}>
          Authorized Personnel Portal
        </span>
      </div>

      {/* Login Card */}
      <div className="hud-card bg-white p-4">
        <div className="border-bottom pb-2 mb-3">
          <h5 className="m-0 text-dark fw-bold" style={{ fontSize: '1.1rem' }}>Sign In</h5>
          <small className="text-muted font-sans">Authorized personnel access only</small>
        </div>

        {error && (
          <div className="alert alert-danger p-3 mb-4 font-sans text-danger" style={{ fontSize: '0.85rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Email Field */}
          <div className="mb-3">
            <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.8rem' }}>EMAIL ADDRESS</label>
            <div className="position-relative">
              <span className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
                <Mail size={16} />
              </span>
              <input
                type="email"
                className="form-control hud-input ps-5 w-100"
                placeholder="name@agency.gov"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="mb-3">
            <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.8rem' }}>PASSWORD</label>
            <div className="position-relative">
              <span className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
                <KeyRound size={16} />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-control hud-input ps-5 pe-5 w-100"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="btn border-0 position-absolute top-50 end-0 translate-middle-y pe-3 text-muted bg-transparent hover-text-dark"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Remember & Forgot Row */}
          <div className="d-flex align-items-center justify-content-between mb-3 mt-1">
            <div className="form-check">
              <input
                type="checkbox"
                className="form-check-input"
                id="rememberSession"
                style={{ cursor: 'pointer' }}
              />
              <label className="form-check-label font-sans text-muted ms-1" htmlFor="rememberSession" style={{ fontSize: '0.78rem', cursor: 'pointer' }}>
                Trust this computer
              </label>
            </div>

            <button
              type="button"
              className="btn border-0 p-0 text-primary font-sans bg-transparent text-decoration-none"
              style={{ fontSize: '0.78rem', fontWeight: '500' }}
              onClick={() => {
                setForgotStatus('');
                setShowForgotModal(true);
              }}
            >
              Forgot Password?
            </button>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="hud-btn hud-btn-filled w-100 py-2 d-flex align-items-center justify-content-center gap-2"
            disabled={loading}
          >
            {loading ? (
              <>
                <div className="spinner-border spinner-border-sm text-light" role="status"></div>
                <span>Signing In...</span>
              </>
            ) : (
              <span>Sign In</span>
            )}
          </button>
        </form>

        {/* Quick Mock Login Assistance */}
        <div className="mt-4 text-center border-top pt-3" style={{ fontSize: '0.75rem' }}>
          <span className="text-muted">Standard Demo Keys:</span>
          <div className="d-flex justify-content-center gap-2 mt-2 flex-wrap">
            {[
              { email: 'admin@parasight.gov', password: 'password123', label: 'Admin' },
              { email: 'user@parasight.gov', password: 'userpass', label: 'User' },
              { email: 'viewer@parasight.gov', password: 'viewer123', label: 'Viewer' }
            ].map((cred) => (
              <button
                key={cred.label}
                type="button"
                className="hud-btn hud-btn-filled btn-sm"
                onClick={() => {
                  setEmail(cred.email);
                  setPassword(cred.password);
                }}
              >
                Sign in as {cred.label}
              </button>
            ))}
            <div className="text-center mt-3" style={{ fontSize: '0.85rem' }}>
              Don't have an account? <button type="button" className="btn btn-link p-0" onClick={() => navigate('/signup')}>Sign Up</button>
            </div>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ background: 'rgba(0, 0, 0, 0.4)', zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered" style={{ maxWidth: '400px' }}>
            <div className="modal-content border-0 rounded bg-white text-dark p-4 shadow">
              <div className="modal-header border-0 d-flex justify-content-between align-items-center p-0 pb-3 mb-3 border-bottom">
                <h5 className="modal-title font-sans text-dark fw-bold" style={{ fontSize: '1.1rem' }}>Recover Password</h5>
                <button type="button" className="btn-close bg-transparent border-0 text-muted" onClick={() => setShowForgotModal(false)}>
                  <X size={18} />
                </button>
              </div>
              <div className="modal-body p-0">
                {forgotStatus ? (
                  <div className={`alert font-sans border ${forgotStatus.includes('dispatched') ? 'alert-success border-success bg-success bg-opacity-10 text-success' : 'alert-info'} p-3 rounded`} style={{ fontSize: '0.85rem' }}>
                    {forgotStatus}
                  </div>
                ) : (
                  <p className="text-muted font-sans mb-3" style={{ fontSize: '0.85rem', lineHeight: '1.4' }}>
                    Provide your authorized email address below to receive password recovery instructions.
                  </p>
                )}

                {!forgotStatus.includes('dispatched') && (
                  <form onSubmit={handleForgotSubmit}>
                    <div className="mb-4">
                      <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.8rem' }}>EMAIL ADDRESS</label>
                      <input
                        type="email"
                        className="form-control hud-input w-100"
                        placeholder="operator@agency.gov"
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="d-flex gap-2">
                      <button type="button" className="btn btn-outline-secondary w-50 font-sans" onClick={() => setShowForgotModal(false)}>Cancel</button>
                      <button type="submit" className="hud-btn hud-btn-filled w-50 py-2" disabled={forgotStatus === 'PENDING'}>
                        {forgotStatus === 'PENDING' ? 'Sending...' : 'Send Link'}
                      </button>
                    </div>
                  </form>
                )}

                {forgotStatus.includes('dispatched') && (
                  <button type="button" className="hud-btn hud-btn-filled w-100 py-2 mt-2" onClick={() => setShowForgotModal(false)}>Close</button>
                )}
            </div>
          </div>
        </div>
      </div>
      )}
    </div>
</div>
    );
};

    export default Login;
