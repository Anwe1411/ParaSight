// src/components/AI/AISafetyAdvisor.jsx
import React, { useEffect, useState } from 'react';
import { ShieldAlert, AlertCircle } from 'lucide-react';
import { getSafetyWarnings } from '../../services/aiSafetyService';

const AISafetyAdvisor = ({ systemType }) => {
  const [warnings, setWarnings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWarnings = async () => {
      setLoading(true);
      const data = await getSafetyWarnings(systemType);
      setWarnings(data);
      setLoading(false);
    };
    fetchWarnings();
  }, [systemType]);

  if (loading) {
    return (
      <div className="hud-card bg-white mb-4 p-3 d-flex align-items-center">
        <ShieldAlert className="text-primary mr-2" size={20} />
        <span className="font-sans text-muted">Analyzing safety...</span>
      </div>
    );
  }

  if (!warnings.length) {
    return (
      <div className="hud-card bg-white mb-4 p-3 d-flex items-center">
        <ShieldAlert className="text-success mr-2" size={20} />
        <span className="font-sans text-success">All jumps within safety thresholds.</span>
      </div>
    );
  }

  return (
    <div className="hud-card bg-white mb-4 p-3">
      <div className="d-flex align-items-center mb-2">
        <AlertCircle className="text-danger mr-2" size={20} />
        <h5 className="m-0 font-sans text-danger fw-bold">Safety Advisor Alerts</h5>
      </div>
      <ul className="list-unstyled mb-0">
        {warnings.map((w) => (
          <li key={w.id} className="font-sans text-danger mb-1">
            Record <strong>{w.id}</strong>: {w.warnings.join(', ')}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AISafetyAdvisor;
