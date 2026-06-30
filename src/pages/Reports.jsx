import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { jumpRecordService } from '../services/jumpRecordService';
import { 
  FileText, 
  Download, 
  Compass, 
  TrendingUp, 
  Award, 
  ShieldAlert,
  Layers,
  ArrowUpDown
} from 'lucide-react';

const Reports = () => {
  const { systemType } = useParams();
  const [allRecords, setAllRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const data = await jumpRecordService.getAll();
      setAllRecords(data || []);
      setLoading(false);
    };

    loadData();
  }, []);

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="text-center p-5 text-muted font-sans">
        <div className="spinner-border spinner-border-sm text-primary me-2"></div>
        Compiling operations ledger reports...
      </div>
    );
  }

  // Filter records for active system
  const systemRecords = allRecords.filter(r => r.systemType === systemType);

  // 1. Jumps by Agency
  const agencyStatsMap = {};
  systemRecords.forEach(r => {
    const agency = r.agencyBelonging;
    if (!agencyStatsMap[agency]) {
      agencyStatsMap[agency] = { count: 0, totalAlt: 0, maxAlt: 0 };
    }
    agencyStatsMap[agency].count += 1;
    agencyStatsMap[agency].totalAlt += r.dropAltitude;
    if (r.dropAltitude > agencyStatsMap[agency].maxAlt) {
      agencyStatsMap[agency].maxAlt = r.dropAltitude;
    }
  });
  const agencyStats = Object.keys(agencyStatsMap).map(name => ({
    name,
    count: agencyStatsMap[name].count,
    avgAltitude: Math.round(agencyStatsMap[name].totalAlt / agencyStatsMap[name].count),
    maxAltitude: agencyStatsMap[name].maxAlt
  })).sort((a, b) => b.count - a.count);

  // 2. Jumps by Aircraft
  const aircraftStatsMap = {};
  systemRecords.forEach(r => {
    const ac = r.aircraft;
    if (!aircraftStatsMap[ac]) {
      aircraftStatsMap[ac] = { count: 0, totalAlt: 0, totalSpeed: 0 };
    }
    aircraftStatsMap[ac].count += 1;
    aircraftStatsMap[ac].totalAlt += r.dropAltitude;
    aircraftStatsMap[ac].totalSpeed += r.speed;
  });
  const aircraftStats = Object.keys(aircraftStatsMap).map(name => ({
    name,
    count: aircraftStatsMap[name].count,
    avgAltitude: Math.round(aircraftStatsMap[name].totalAlt / aircraftStatsMap[name].count),
    avgSpeed: Math.round(aircraftStatsMap[name].totalSpeed / aircraftStatsMap[name].count)
  })).sort((a, b) => b.count - a.count);

  // 3. Jumps by System (MCPS vs AHDP)
  const systemStatsMap = { MCPS: { count: 0, totalAlt: 0, uniqueJumpers: new Set() }, AHDP: { count: 0, totalAlt: 0, uniqueJumpers: new Set() } };
  allRecords.forEach(r => {
    const sys = r.systemType;
    if (systemStatsMap[sys]) {
      systemStatsMap[sys].count += 1;
      systemStatsMap[sys].totalAlt += r.dropAltitude;
      systemStatsMap[sys].uniqueJumpers.add(r.jumperName);
    }
  });
  const systemStats = Object.keys(systemStatsMap).map(name => ({
    name,
    count: systemStatsMap[name].count,
    avgAltitude: systemStatsMap[name].count > 0 ? Math.round(systemStatsMap[name].totalAlt / systemStatsMap[name].count) : 0,
    jumpers: systemStatsMap[name].uniqueJumpers.size
  }));

  // 4. Monthly Statistics
  const monthlyMap = {};
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  systemRecords.forEach(r => {
    if (r.jumpDate && r.jumpDate.length >= 7) {
      const monthKey = r.jumpDate.substring(0, 7); // e.g. "2025-05"
      if (!monthlyMap[monthKey]) {
        monthlyMap[monthKey] = { count: 0, totalDropAlt: 0, totalDeployAlt: 0 };
      }
      monthlyMap[monthKey].count += 1;
      monthlyMap[monthKey].totalDropAlt += r.dropAltitude;
      monthlyMap[monthKey].totalDeployAlt += r.deploymentAltitude;
    }
  });
  const monthlyStats = Object.keys(monthlyMap)
    .sort()
    .map(key => {
      const [year, monthNum] = key.split('-');
      const monthIndex = parseInt(monthNum, 10) - 1;
      const label = `${months[monthIndex]} ${year}`;
      const count = monthlyMap[key].count;
      return {
        month: label,
        count,
        avgDropAltitude: Math.round(monthlyMap[key].totalDropAlt / count),
        avgDeploymentAltitude: Math.round(monthlyMap[key].totalDeployAlt / count)
      };
    });

  // 5. Highest Altitude Jumps (Top 10)
  const highestAltitudeStats = [...systemRecords]
    .sort((a, b) => b.dropAltitude - a.dropAltitude)
    .slice(0, 10);

  return (
    <div className="container-fluid py-4 bg-light" style={{ minHeight: 'calc(100vh - 70px)' }}>
      
      {/* Print Control Panel Header */}
      <div className="hud-card bg-white mb-4 no-print">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div className="d-flex align-items-center gap-3">
            <FileText className="text-secondary" size={20} />
            <div>
              <h5 className="m-0 font-sans text-dark fw-bold">Operations Report Center</h5>
              <small className="text-muted font-sans">Generate and export official {systemType} jump ledgers</small>
            </div>
          </div>

          <button 
            onClick={handlePrint}
            className="hud-btn hud-btn-filled d-flex align-items-center gap-2 py-2 fs-sm"
          >
            <Download size={16} />
            Download PDF Report
          </button>
        </div>
      </div>

      {/* Printed Header Block */}
      <div className="d-none d-print-block mb-4 border-bottom pb-3 text-center">
        <h2 className="m-0 fw-bold text-dark">{systemType} SYSTEM - OPERATIONS LEDGER SUMMARY</h2>
        <h6 className="m-0 mt-1 text-secondary font-sans text-uppercase tracking-wider" style={{ fontSize: '0.8rem' }}>
          Official Parajumper Deployment Record - Dept of Defense Digital Services
        </h6>
        <div className="mt-2 text-muted font-sans" style={{ fontSize: '0.8rem' }}>
          Report Date: {new Date().toISOString().substring(0, 10)} {new Date().toTimeString().split(' ')[0]} Zulu
        </div>
      </div>

      {/* Report Cards Grid */}
      <div className="row g-4">
        {/* Section 1: Jumps By Agency & System comparison side-by-side */}
        <div className="col-12 col-xl-6">
          <div className="hud-card bg-white h-100">
            <div className="border-bottom pb-2 mb-3">
              <h5 className="m-0 font-sans text-dark fw-bold" style={{ fontSize: '1rem' }}>Jumps By Agency</h5>
              <small className="text-muted font-sans">Summary metrics grouped by active military branch</small>
            </div>
            <div className="hud-table-container">
              <table className="hud-table">
                <thead>
                  <tr>
                    <th>AGENCY</th>
                    <th>JUMP COUNT</th>
                    <th>AVG DROP ALT (FT)</th>
                    <th>MAX ALT (FT)</th>
                  </tr>
                </thead>
                <tbody>
                  {agencyStats.map(stat => (
                    <tr key={stat.name}>
                      <td className="fw-semibold text-dark">{stat.name}</td>
                      <td className="font-sans text-dark fw-semibold">{stat.count} jumps</td>
                      <td className="font-sans">{stat.avgAltitude.toLocaleString()}</td>
                      <td className="font-sans text-success fw-semibold">{stat.maxAltitude.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Section 2: Jumps by System (System Comparison) */}
        <div className="col-12 col-xl-6">
          <div className="hud-card bg-white h-100">
            <div className="border-bottom pb-2 mb-3">
              <h5 className="m-0 font-sans text-dark fw-bold" style={{ fontSize: '1rem' }}>System-Level Comparison</h5>
              <small className="text-muted font-sans">MCPS versus AHDP deployment stats</small>
            </div>
            <div className="hud-table-container">
              <table className="hud-table">
                <thead>
                  <tr>
                    <th>PLATFORM SYSTEM</th>
                    <th>TOTAL RECORDS</th>
                    <th>UNIQUE OPERATIVES</th>
                    <th>AVG DROP ALT (FT)</th>
                  </tr>
                </thead>
                <tbody>
                  {systemStats.map(stat => (
                    <tr key={stat.name} className={stat.name === systemType ? 'bg-light font-bold border-left-highlight' : ''}>
                      <td className="fw-semibold text-primary">{stat.name} {stat.name === systemType ? '(Active)' : ''}</td>
                      <td className="font-sans text-dark fw-semibold">{stat.count} entries</td>
                      <td className="font-sans">{stat.jumpers} jumpers</td>
                      <td className="font-sans">{stat.avgAltitude.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Section 3: Jumps By Aircraft */}
        <div className="col-12 col-xl-6">
          <div className="hud-card bg-white h-100">
            <div className="border-bottom pb-2 mb-3">
              <h5 className="m-0 font-sans text-dark fw-bold" style={{ fontSize: '1rem' }}>Jumps By Aircraft</h5>
              <small className="text-muted font-sans">Usage distribution and speed logs per aircraft platform</small>
            </div>
            <div className="hud-table-container">
              <table className="hud-table">
                <thead>
                  <tr>
                    <th>AIRCRAFT PLATFORM</th>
                    <th>JUMP COUNT</th>
                    <th>AVG DROP ALT (FT)</th>
                    <th>AVG SPEED (KTS)</th>
                  </tr>
                </thead>
                <tbody>
                  {aircraftStats.map(stat => (
                    <tr key={stat.name}>
                      <td className="fw-semibold text-dark">{stat.name}</td>
                      <td className="font-sans text-dark fw-semibold">{stat.count} drops</td>
                      <td className="font-sans">{stat.avgAltitude.toLocaleString()}</td>
                      <td className="font-sans">{stat.avgSpeed} kts</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Section 4: Monthly Jump Statistics */}
        <div className="col-12 col-xl-6">
          <div className="hud-card bg-white h-100">
            <div className="border-bottom pb-2 mb-3">
              <h5 className="m-0 font-sans text-dark fw-bold" style={{ fontSize: '1rem' }}>Monthly Jump Statistics</h5>
              <small className="text-muted font-sans">Average drop altitudes grouped by calendar month</small>
            </div>
            <div className="hud-table-container">
              <table className="hud-table">
                <thead>
                  <tr>
                    <th>MONTH</th>
                    <th>JUMPS COMPLETED</th>
                    <th>AVG DROP ALT (FT)</th>
                    <th>AVG DEPLOY ALT (FT)</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyStats.map(stat => (
                    <tr key={stat.month}>
                      <td className="fw-semibold text-dark">{stat.month}</td>
                      <td className="font-sans text-primary fw-semibold">{stat.count} drops</td>
                      <td className="font-sans">{stat.avgDropAltitude.toLocaleString()}</td>
                      <td className="font-sans text-secondary">{stat.avgDeploymentAltitude.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Section 5: Highest Altitude Jumps (Top 10) */}
        <div className="col-12">
          <div className="hud-card bg-white">
            <div className="border-bottom pb-2 mb-3">
              <h5 className="m-0 font-sans text-dark fw-bold" style={{ fontSize: '1rem' }}>Highest Altitude Drop Records</h5>
              <small className="text-muted font-sans">Top 10 highest altitudes logged under {systemType}</small>
            </div>
            <div className="hud-table-container">
              <table className="hud-table">
                <thead>
                  <tr>
                    <th>SL NO</th>
                    <th>RECORD ID</th>
                    <th>JUMPER FULL NAME</th>
                    <th>AGENCY</th>
                    <th>AIRCRAFT</th>
                    <th>DATE</th>
                    <th>JUMP TYPE</th>
                    <th>SPEED (KTS)</th>
                    <th>DROP ALTITUDE</th>
                    <th>DEPLOYMENT ALTITUDE</th>
                  </tr>
                </thead>
                <tbody>
                  {highestAltitudeStats.map(r => (
                    <tr key={r.id}>
                      <td className="font-sans text-muted fw-bold">{r.slNo}</td>
                      <td className="font-sans text-primary fw-bold">{r.id}</td>
                      <td className="fw-semibold text-dark">{r.jumperName}</td>
                      <td><span className="badge hud-badge-blue">{r.agencyBelonging}</span></td>
                      <td>{r.aircraft}</td>
                      <td className="font-sans">{r.jumpDate}</td>
                      <td>
                        <span className={`hud-badge ${r.jumpType === 'HALO' || r.jumpType === 'HAHO' ? 'hud-badge-red' : 'hud-badge-green'}`}>
                          {r.jumpType}
                        </span>
                      </td>
                      <td className="font-sans">{r.speed} kts</td>
                      <td className="font-sans text-success fw-bold">{r.dropAltitude.toLocaleString()} FT</td>
                      <td className="font-sans text-secondary">{r.deploymentAltitude.toLocaleString()} FT</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Printed Layout Footer */}
      <div className="d-none d-print-block mt-4 text-center font-sans text-muted pt-3 border-top" style={{ fontSize: '0.75rem' }}>
        Confidential Operations Enclave - ParaSight Management System Report ID: PS-R-{Math.floor(10000 + Math.random() * 90000)}
      </div>

      <style>{`
        .border-left-highlight {
          border-left: 3px solid var(--color-blue-light);
        }
      `}</style>
    </div>
  );
};

export default Reports;
