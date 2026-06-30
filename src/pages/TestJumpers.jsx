import React, { useEffect, useState } from 'react';
import { getTestJumpers } from '../services/testJumpersService';
import { Layers } from 'lucide-react';

const TestJumpers = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecords = async () => {
      try {
        const data = await getTestJumpers();
        setRecords(data);
      } catch (err) {
        console.error('Failed to fetch test jumpers:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecords();
  }, []);

  if (loading) {
    return (
      <div className="text-center p-5 text-muted font-sans">
        <div className="spinner-border spinner-border-sm text-primary me-2" />
        Loading test jumper records...
      </div>
    );
  }

  return (
    <div className="container-fluid py-4 bg-light" style={{ minHeight: 'calc(100vh - 70px)' }}>
      <div className="hud-card bg-white mb-4">
        <h4 className="m-0 text-dark fw-bold">Test Jumpers</h4>
        <div className="hud-table-container mt-3">
          <table className="hud-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Agency</th>
                <th>System Tested</th>
                <th>Test Date</th>
                <th>Jump Count</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {records.map((rec) => (
                <tr key={rec.id}>
                  <td>{rec.name}</td>
                  <td>{rec.agency}</td>
                  <td>{rec.systemTested}</td>
                  <td>{rec.testDate}</td>
                  <td>{rec.jumpCount}</td>
                  <td>{rec.remarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TestJumpers;
