import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { jumpRecordService } from '../services/jumpRecordService';
import { Search, Filter, ArrowUpDown } from 'lucide-react';

const JumperInsights = () => {
  const { systemType } = useParams();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search & filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAgency, setFilterAgency] = useState('ALL');
  const [filterJumpType, setFilterJumpType] = useState('ALL');

  // Sorting state
  const [sortField, setSortField] = useState('');
  const [sortAsc, setSortAsc] = useState(true);

  const loadRecords = async () => {
    setLoading(true);
    const data = await jumpRecordService.getAll(systemType);
    setRecords(data || []);
    setLoading(false);
  };

  useEffect(() => {
    loadRecords();
  }, [systemType]);

  const handleSortChange = (field) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const sortedRecords = React.useMemo(() => {
    let filtered = records.filter((r) => {
      const matchesSearch = r.jumperName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesAgency = filterAgency === 'ALL' || r.agencyBelonging === filterAgency;
      const matchesJumpType = filterJumpType === 'ALL' || r.jumpType === filterJumpType;
      return matchesSearch && matchesAgency && matchesJumpType;
    });

    if (sortField) {
      filtered = [...filtered].sort((a, b) => {
        const aVal = a[sortField];
        const bVal = b[sortField];
        if (typeof aVal === 'number' && typeof bVal === 'number') {
          return sortAsc ? aVal - bVal : bVal - aVal;
        }
        // For dates or strings
        const aStr = aVal?.toString()?.toLowerCase() ?? '';
        const bStr = bVal?.toString()?.toLowerCase() ?? '';
        if (aStr < bStr) return sortAsc ? -1 : 1;
        if (aStr > bStr) return sortAsc ? 1 : -1;
        return 0;
      });
    }
    return filtered;
  }, [records, searchTerm, filterAgency, filterJumpType, sortField, sortAsc]);

  return (
    <div className="container-fluid py-4 bg-light" style={{ minHeight: 'calc(100vh - 70px)' }}>
      {/* Header */}
      <div className="hud-card bg-white mb-4">
        <h4 className="m-0 text-dark fw-bold">{systemType} Jumper Insights</h4>
        <small className="text-muted font-sans">Detailed jumper records and analytics</small>
      </div>

      {/* Filters */}
      <div className="hud-card bg-white mb-4">
        <div className="row g-3 align-items-end">
          <div className="col-12 col-sm-6 col-md-4">
            <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.78rem' }}>SEARCH BY NAME</label>
            <div className="position-relative">
              <span className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted"><Search size={16} /></span>
              <input type="text" className="form-control hud-input ps-5 w-100" placeholder="Jumper name..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
          </div>
          <div className="col-12 col-sm-4 col-md-2">
            <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.78rem' }}>AGENCY</label>
            <select className="form-select hud-input w-100" value={filterAgency} onChange={(e) => setFilterAgency(e.target.value)}>
              <option value="ALL">All Agencies</option>
              <option value="IAF">IAF</option>
              <option value="Army">Army</option>
              <option value="Navy">Navy</option>
              <option value="Special Forces">Special Forces</option>
              <option value="Coast Guard">Coast Guard</option>
            </select>
          </div>
          <div className="col-12 col-sm-4 col-md-2">
            <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.78rem' }}>JUMP TYPE</label>
            <select className="form-select hud-input w-100" value={filterJumpType} onChange={(e) => setFilterJumpType(e.target.value)}>
              <option value="ALL">All Types</option>
              <option value="HALO">HALO</option>
              <option value="HAHO">HAHO</option>
              <option value="Night Jump">Night Jump</option>
              <option value="Free Fall">Free Fall</option>
            </select>
          </div>
          <div className="col-12 col-sm-4 col-md-2">
            <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.78rem' }}>SORT BY</label>
            <select className="form-select hud-input w-100" value={sortField} onChange={(e) => setSortField(e.target.value)}>
              <option value="">None</option>
              <option value="dropAltitude">Drop Altitude</option>
              <option value="deploymentAltitude">Deploy Altitude</option>
              <option value="speed">Speed</option>
              <option value="jumpCount">Jump Count</option>
              <option value="jumpDate">Date</option>
            </select>
            <div className="form-check mt-2">
              <input className="form-check-input" type="checkbox" id="sortOrder" checked={sortAsc} onChange={() => setSortAsc(!sortAsc)} />
              <label className="form-check-label font-sans" htmlFor="sortOrder">Ascending</label>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="hud-card bg-white">
        {loading ? (
          <div className="text-center p-5 text-muted font-sans"><div className="spinner-border spinner-border-sm text-primary me-2"></div> Loading records...</div>
        ) : (
          <div className="hud-table-container">
            <table className="hud-table">
              <thead>
                <tr>
                  <th>SL NO</th>
                  <th>JUMPER NAME</th>
                  <th>AGENCY</th>
                  <th>AIRCRAFT</th>
                  <th>DATE</th>
                  <th>JUMP TYPE</th>
                  <th>DROP ALT (FT)</th>
                  <th>DEPLOY ALT (FT)</th>
                  <th>SPEED (KTS)</th>
                </tr>
              </thead>
              <tbody>
                {sortedRecords.length > 0 ? (
                  sortedRecords.map((r) => (
                    <tr key={r.id}>
                      <td className="font-sans text-muted fw-bold">{r.slNo}</td>
                      <td className="fw-semibold text-dark">{r.jumperName}</td>
                      <td><span className="badge hud-badge-blue">{r.agencyBelonging}</span></td>
                      <td>{r.aircraft}</td>
                      <td className="font-sans">{r.jumpDate}</td>
                      <td><span className={`hud-badge ${r.jumpType === 'HALO' || r.jumpType === 'HAHO' ? 'hud-badge-red' : 'hud-badge-green'}`}>{r.jumpType}</span></td>
                      <td className="font-sans fw-bold text-success">{r.dropAltitude.toLocaleString()} FT</td>
                      <td className="font-sans text-secondary">{r.deploymentAltitude.toLocaleString()} FT</td>
                      <td className="font-sans">{r.speed} kts</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="9" className="text-center font-sans text-muted p-4">No jumper records match your criteria.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default JumperInsights;
