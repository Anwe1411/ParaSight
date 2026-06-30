/* src/components/AI/AIDeploymentRecommendation.jsx */
import React, { useState } from 'react';
import { ArrowUpCircle } from 'lucide-react';

// Mock service – in a real app this would call aiDeploymentService
const mockRecommend = (dropAlt, speed, wind) => {
  let altitude = 4000;
  let reason = 'Standard deployment threshold.';
  if (dropAlt >= 25000) {
    altitude = 4500;
    reason = 'High-altitude entry. Increased oxygen rarity warrants higher deployment.';
  }
  if (wind > 15) {
    altitude += 500;
    reason += ' Cross‑wind component requires extended steering window.';
  }
  if (speed > 170) {
    altitude += 200;
    reason += ' Elevated exit speed needs extra buffer.';
  }
  return { altitude, reason };
};

const AIDeploymentRecommendation = ({ systemType }) => {
  const [input, setInput] = useState({ dropAlt: 25000, speed: 150, wind: 12 });
  const [result, setResult] = useState(null);
  const handleChange = (field) => (e) => setInput({ ...input, [field]: Number(e.target.value) });
  const run = (e) => {
    e.preventDefault();
    setResult(mockRecommend(input.dropAlt, input.speed, input.wind));
  };

  return (
    <div className="hud-card bg-white h-100 border-left-blue p-3 mb-4">
      <h5 className="m-0 font-sans text-dark fw-bold" style={{ fontSize: '1.05rem' }}>AI Deployment Recommendation</h5>
      <small className="text-muted font-sans">Predict recommended deployment altitude</small>
      <form onSubmit={run} className="mt-3">
        <div className="row g-2">
          <div className="col-4">
            <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.72rem' }}>Drop Alt (ft)</label>
            <input type="number" className="form-control hud-input w-100" value={input.dropAlt} onChange={handleChange('dropAlt')} required />
          </div>
          <div className="col-4">
            <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.72rem' }}>Speed (kts)</label>
            <input type="number" className="form-control hud-input w-100" value={input.speed} onChange={handleChange('speed')} required />
          </div>
          <div className="col-4">
            <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.72rem' }}>Wind (kts)</label>
            <input type="number" className="form-control hud-input w-100" value={input.wind} onChange={handleChange('wind')} required />
          </div>
        </div>
        <button type="submit" className="hud-btn hud-btn-filled w-100 mt-3" style={{ fontSize: '0.8rem' }}>
          <ArrowUpCircle size={14} className="mr-1" /> Run Recommendation
        </button>
      </form>
      {result && (
        <div className="mt-3 p-3 border rounded bg-light font-sans" style={{ fontSize: '0.85rem' }}>
          <strong>Recommended Altitude:</strong> {result.altitude} ft AGL
          <p className="mt-2 mb-0">{result.reason}</p>
        </div>
      )}
    </div>
  );
};

export default AIDeploymentRecommendation;
