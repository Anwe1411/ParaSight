import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield, Eye, EyeOff, Mail, User, KeyRound, X } from 'lucide-react';

const Signup = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      await register(email, password, name);
      // After successful registration, navigate to the system selection page
      navigate('/system-selection');
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 px-3 py-5" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="w-100" style={{ maxWidth: '400px', zIndex: 10 }}>
        {/* Portal Header */}
        <div className="text-center mb-4">
          <div className="d-inline-flex p-3 border rounded-circle bg-white mb-2" style={{ borderColor: '#cbd5e1' }}>
            <Shield size={32} className="text-primary" />
          </div>
          <h2 className="text-dark font-sans fw-bold m-0" style={{ fontSize: '1.75rem', letterSpacing: '-0.5px' }}>ParaSight</h2>
          <span className="text-muted font-sans text-uppercase tracking-wider" style={{ fontSize: '0.75rem', fontWeight: '500' }}>Create New Account</span>
        </div>

        {error && (
          <div className="alert alert-danger p-3 mb-4 font-sans text-danger" style={{ fontSize: '0.85rem' }}>{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Name Field */}
          <div className="mb-3">
            <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.8rem' }}>FULL NAME</label>
            <div className="position-relative">
              <span className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted"><User size={16} /></span>
              <input
                type="text"
                className="form-control hud-input ps-5 w-100"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Email Field */}
          <div className="mb-3">
            <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.8rem' }}>EMAIL ADDRESS</label>
            <div className="position-relative">
              <span className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted"><Mail size={16} /></span>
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
              <span className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted"><KeyRound size={16} /></span>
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

          {/* Confirm Password */}
          <div className="mb-4">
            <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.8rem' }}>CONFIRM PASSWORD</label>
            <div className="position-relative">
              <span className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted"><KeyRound size={16} /></span>
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-control hud-input ps-5 pe-5 w-100"
                placeholder="••••••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="hud-btn hud-btn-filled w-100 py-2 d-flex align-items-center justify-content-center gap-2"
            disabled={loading}
          >
            {loading ? (
              <>
                <div className="spinner-border spinner-border-sm text-light" role="status" />
                <span>Creating Account...</span>
              </>
            ) : (
              <span>Sign Up</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
