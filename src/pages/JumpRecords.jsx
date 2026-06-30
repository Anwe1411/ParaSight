import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { jumpRecordService } from '../services/jumpRecordService';
import { 
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  Filter, 
  X, 
  Calendar,
  Layers,
  ArrowUpDown,
  FileText
} from 'lucide-react';

const JumpRecords = () => {
  const { systemType } = useParams();
  const navigate = useNavigate();

  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAgency, setFilterAgency] = useState('ALL');
  const [filterAircraft, setFilterAircraft] = useState('ALL');
  const [filterJumpType, setFilterJumpType] = useState('ALL');
  const [filterStartDate, setFilterStartDate] = useState('');
  const [filterEndDate, setFilterEndDate] = useState('');

  // Modals state
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('ADD');
  const [editingId, setEditingId] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    jumperName: '',
    agencyBelonging: 'IAF',
    aircraft: 'C130J',
    jumpDate: '',
    jumpCount: '',
    jumpType: 'HALO',
    dropAltitude: '',
    deploymentAltitude: '',
    speed: '',
    parachuteSystem: '',
    systemType: systemType || 'MCPS'
  });

  const loadRecords = async () => {
    setLoading(true);
    const data = await jumpRecordService.getAll(systemType);
    setRecords(data || []);
    setLoading(false);
  };

  useEffect(() => {
    loadRecords();
    // Keep form systemType in sync with URL
    setFormData(prev => ({ ...prev, systemType: systemType || 'MCPS' }));
  }, [systemType]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleOpenAdd = () => {
    setModalMode('ADD');
    setFormData({
      jumperName: '',
      agencyBelonging: 'IAF',
      aircraft: 'C130J',
      jumpDate: new Date().toISOString().split('T')[0],
      jumpCount: '',
      jumpType: 'HALO',
      dropAltitude: '',
      deploymentAltitude: '',
      speed: '',
      parachuteSystem: systemType === 'MCPS' ? 'MCPS-1' : 'AHDP-1',
      systemType: systemType || 'MCPS'
    });
    setShowModal(true);
  };

  const handleOpenEdit = (rec) => {
    setModalMode('EDIT');
    setEditingId(rec.id);
    setFormData({
      jumperName: rec.jumperName,
      agencyBelonging: rec.agencyBelonging,
      aircraft: rec.aircraft,
      jumpDate: rec.jumpDate,
      jumpCount: rec.jumpCount,
      jumpType: rec.jumpType,
      dropAltitude: rec.dropAltitude,
      deploymentAltitude: rec.deploymentAltitude,
      speed: rec.speed,
      parachuteSystem: rec.parachuteSystem,
      systemType: rec.systemType
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm(`Are you sure you want to delete record ${id}?`)) {
      await jumpRecordService.delete(id);
      await loadRecords();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      jumpCount: Number(formData.jumpCount),
      dropAltitude: Number(formData.dropAltitude),
      deploymentAltitude: Number(formData.deploymentAltitude),
      speed: Number(formData.speed)
    };

    if (modalMode === 'ADD') {
      await jumpRecordService.create(payload);
    } else {
      await jumpRecordService.update(editingId, payload);
    }

    setShowModal(false);
    await loadRecords();
  };

  const handleSystemTypeFilterChange = (e) => {
    const nextSystem = e.target.value;
    if (nextSystem !== systemType) {
      navigate(`/records/${nextSystem}`);
    }
  };

  // Filter Logic
  const filteredRecords = records.filter(r => {
    // Ensure systemType matches
    if (r.systemType !== systemType) return false;
    const matchesSearch = 
      r.jumperName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.parachuteSystem.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesAgency = filterAgency === 'ALL' || r.agencyBelonging === filterAgency;
    const matchesAircraft = filterAircraft === 'ALL' || r.aircraft === filterAircraft;
    const matchesJumpType = filterJumpType === 'ALL' || r.jumpType === filterJumpType;

    // Date range filter
    let matchesDate = true;
    if (filterStartDate) {
      matchesDate = matchesDate && r.jumpDate >= filterStartDate;
    }
    if (filterEndDate) {
      matchesDate = matchesDate && r.jumpDate <= filterEndDate;
    }

    return matchesSearch && matchesAgency && matchesAircraft && matchesJumpType && matchesDate;
  });

  return (
    <div className="container-fluid py-4 bg-light" style={{ minHeight: 'calc(100vh - 70px)' }}>
      
      {/* 1. Filtering & Search Card */}
      <div className="hud-card bg-white mb-4">
        <div className="row g-3">
          {/* Search bar */}
          <div className="col-12 col-md-4">
            <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.78rem' }}>SEARCH RECORDS</label>
            <div className="position-relative">
              <span className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
                <Search size={16} />
              </span>
              <input 
                type="text" 
                className="form-control hud-input ps-5 w-100" 
                placeholder="Search by ID, Name, Parachute..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* System Type Scoper (Filter) */}
          <div className="col-6 col-sm-4 col-md-2">
            <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.78rem' }}>SYSTEM TYPE</label>
            <select 
              className="form-select hud-input w-100"
              value={systemType}
              onChange={handleSystemTypeFilterChange}
            >
              <option value="MCPS">MCPS</option>
              <option value="AHDP">AHDP</option>
            </select>
          </div>

          {/* Agency Filter */}
          <div className="col-6 col-sm-4 col-md-2">
            <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.78rem' }}>AGENCY</label>
            <select 
              className="form-select hud-input w-100"
              value={filterAgency}
              onChange={(e) => setFilterAgency(e.target.value)}
            >
              <option value="ALL">All Agencies</option>
              <option value="IAF">IAF</option>
              <option value="Army">Army</option>
              <option value="Navy">Navy</option>
              <option value="Special Forces">Special Forces</option>
              <option value="Coast Guard">Coast Guard</option>
            </select>
          </div>

          {/* Aircraft Filter */}
          <div className="col-6 col-sm-4 col-md-2">
            <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.78rem' }}>AIRCRAFT</label>
            <select 
              className="form-select hud-input w-100"
              value={filterAircraft}
              onChange={(e) => setFilterAircraft(e.target.value)}
            >
              <option value="ALL">All Aircraft</option>
              <option value="C130J">C130J</option>
              <option value="C-17">C-17</option>
              <option value="An-32">An-32</option>
              <option value="Mi-17">Mi-17</option>
              <option value="IL-76">IL-76</option>
            </select>
          </div>

          {/* Jump Type Filter */}
          <div className="col-6 col-sm-4 col-md-2">
            <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.78rem' }}>JUMP TYPE</label>
            <select 
              className="form-select hud-input w-100"
              value={filterJumpType}
              onChange={(e) => setFilterJumpType(e.target.value)}
            >
              <option value="ALL">All Types</option>
              <option value="HALO">HALO</option>
              <option value="HAHO">HAHO</option>
              <option value="Night Jump">Night Jump</option>
              <option value="Free Fall">Free Fall</option>
            </select>
          </div>

          {/* Date range inputs */}
          <div className="col-12 col-sm-6 col-md-4">
            <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.78rem' }}>DATE RANGE START</label>
            <div className="position-relative">
              <span className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
                <Calendar size={15} />
              </span>
              <input 
                type="date" 
                className="form-control hud-input ps-5 w-100" 
                value={filterStartDate}
                onChange={(e) => setFilterStartDate(e.target.value)}
              />
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-4">
            <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.78rem' }}>DATE RANGE END</label>
            <div className="position-relative">
              <span className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
                <Calendar size={15} />
              </span>
              <input 
                type="date" 
                className="form-control hud-input ps-5 w-100" 
                value={filterEndDate}
                onChange={(e) => setFilterEndDate(e.target.value)}
              />
            </div>
          </div>

          {/* Reset button & Add Record */}
          <div className="col-12 col-md-4 d-flex align-items-end justify-content-end gap-2">
            <button 
              onClick={() => {
                setSearchTerm('');
                setFilterAgency('ALL');
                setFilterAircraft('ALL');
                setFilterJumpType('ALL');
                setFilterStartDate('');
                setFilterEndDate('');
              }}
              className="hud-btn w-50 py-2 d-flex align-items-center justify-content-center gap-2"
            >
              Reset Filters
            </button>
            <button 
              onClick={handleOpenAdd}
              className="hud-btn hud-btn-filled w-50 py-2 d-flex align-items-center justify-content-center gap-2"
            >
              <Plus size={16} />
              Add Record
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Data Table Card */}
      <div className="hud-card bg-white">
        <div className="border-bottom pb-2 mb-3 d-flex justify-content-between align-items-center">
          <div>
            <h5 className="m-0 font-sans text-dark fw-bold">{systemType} Jump Records Ledger</h5>
            <small className="text-muted font-sans">Authorized drop registries logged under this deployment platform</small>
          </div>
          <span className="badge hud-badge-blue font-sans">{filteredRecords.length} Entries Logged</span>
        </div>

        {loading ? (
          <div className="text-center p-5 text-muted font-sans">
            <div className="spinner-border spinner-border-sm text-primary me-2"></div>
            Decrypting registry records...
          </div>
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
                  <th>JUMP COUNT</th>
                  <th>JUMP TYPE</th>
                  <th>DROP ALT (FT)</th>
                  <th>DEPLOY ALT (FT)</th>
                  <th>SPEED (KTS)</th>
                  <th>PARACHUTE</th>
                  <th className="text-center">ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.length > 0 ? (
                  filteredRecords.map((r) => (
                    <tr key={r.id}>
                      <td className="font-sans fw-bold text-muted" style={{ fontSize: '0.8rem' }}>{r.slNo}</td>
                      <td className="fw-semibold text-dark">{r.jumperName}</td>
                      <td>
                        <span className="badge hud-badge-blue">{r.agencyBelonging}</span>
                      </td>
                      <td>{r.aircraft}</td>
                      <td className="font-sans">{r.jumpDate}</td>
                      <td className="font-sans text-dark">{r.jumpCount}</td>
                      <td>
                        <span className={`hud-badge ${
                          r.jumpType === 'HALO' ? 'hud-badge-red' : 
                          r.jumpType === 'HAHO' ? 'hud-badge-orange' : 
                          r.jumpType === 'Night Jump' ? 'hud-badge-green' : 'hud-badge-blue'
                        }`}>
                          {r.jumpType}
                        </span>
                      </td>
                      <td className="font-sans fw-semibold">{r.dropAltitude.toLocaleString()}</td>
                      <td className="font-sans text-secondary">{r.deploymentAltitude.toLocaleString()}</td>
                      <td className="font-sans">{r.speed} kts</td>
                      <td className="font-sans fw-semibold text-primary">{r.parachuteSystem}</td>
                      <td>
                        <div className="d-flex align-items-center justify-content-center gap-2">
                          <button 
                            onClick={() => handleOpenEdit(r)}
                            className="btn btn-outline-secondary p-1 border-0 bg-transparent text-secondary hover-text-primary"
                            title="Edit Record"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button 
                            onClick={() => handleDelete(r.id)}
                            className="btn btn-outline-danger p-1 border-0 bg-transparent text-danger hover-text-dark"
                            title="Delete Record"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="12" className="text-center font-sans text-muted p-5">
                      No parachute jump records match your query specifications
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 3. CRUD Dialog Modal */}
      {showModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ background: 'rgba(0, 0, 0, 0.4)', zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content border-0 rounded bg-white text-dark p-4 shadow">
              <div className="modal-header border-0 d-flex justify-content-between align-items-center p-0 pb-3 mb-3 border-bottom">
                <h5 className="modal-title font-sans text-dark fw-bold" style={{ fontSize: '1.1rem' }}>
                  {modalMode === 'ADD' ? 'Log Jump Record Entry' : `Modify Registry Entry - ${editingId}`}
                </h5>
                <button type="button" className="btn-close bg-transparent border-0 text-muted" onClick={() => setShowModal(false)}>
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="modal-body p-0 mb-3">
                  <div className="row g-3">
                    {/* Jumper Name */}
                    <div className="col-12 col-md-6">
                      <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.8rem' }}>JUMPER FULL NAME</label>
                      <input 
                        type="text" 
                        name="jumperName"
                        className="form-control hud-input w-100" 
                        placeholder="e.g., Rahul Kumar"
                        value={formData.jumperName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    {/* System Type */}
                    <div className="col-12 col-md-6">
                      <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.8rem' }}>HARDWARE SYSTEM TYPE</label>
                      <select 
                        name="systemType"
                        className="form-select hud-input w-100"
                        value={formData.systemType}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="MCPS">MCPS (Multi-Canopy)</option>
                        <option value="AHDP">AHDP (High Altitude)</option>
                      </select>
                    </div>

                    {/* Agency Belonging */}
                    <div className="col-12 col-md-4">
                      <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.8rem' }}>AGENCY BELONGING</label>
                      <select 
                        name="agencyBelonging"
                        className="form-select hud-input w-100"
                        value={formData.agencyBelonging}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="IAF">IAF</option>
                        <option value="Army">Army</option>
                        <option value="Navy">Navy</option>
                        <option value="Special Forces">Special Forces</option>
                        <option value="Coast Guard">Coast Guard</option>
                      </select>
                    </div>

                    {/* Aircraft */}
                    <div className="col-12 col-md-4">
                      <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.8rem' }}>AIRCRAFT DEPLOYED</label>
                      <select 
                        name="aircraft"
                        className="form-select hud-input w-100"
                        value={formData.aircraft}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="C130J">C130J</option>
                        <option value="C-17">C-17</option>
                        <option value="An-32">An-32</option>
                        <option value="Mi-17">Mi-17</option>
                        <option value="IL-76">IL-76</option>
                      </select>
                    </div>

                    {/* Jump Date */}
                    <div className="col-12 col-md-4">
                      <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.8rem' }}>JUMP DATE</label>
                      <input 
                        type="date" 
                        name="jumpDate"
                        className="form-control hud-input w-100" 
                        value={formData.jumpDate}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    {/* Jump Count */}
                    <div className="col-12 col-md-4">
                      <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.8rem' }}>CUMULATIVE JUMPS (XP)</label>
                      <input 
                        type="number" 
                        name="jumpCount"
                        className="form-control hud-input w-100" 
                        value={formData.jumpCount}
                        onChange={handleInputChange}
                        required
                        min="0"
                      />
                    </div>

                    {/* Jump Type */}
                    <div className="col-12 col-md-4">
                      <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.8rem' }}>JUMP TYPE</label>
                      <select 
                        name="jumpType"
                        className="form-select hud-input w-100"
                        value={formData.jumpType}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="HALO">HALO</option>
                        <option value="HAHO">HAHO</option>
                        <option value="Night Jump">Night Jump</option>
                        <option value="Free Fall">Free Fall</option>
                      </select>
                    </div>

                    {/* Parachute System */}
                    <div className="col-12 col-md-4">
                      <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.8rem' }}>PARACHUTE SYSTEM ID</label>
                      <input 
                        type="text" 
                        name="parachuteSystem"
                        className="form-control hud-input w-100" 
                        placeholder="e.g., MCPS-T2"
                        value={formData.parachuteSystem}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    {/* Drop Altitude */}
                    <div className="col-12 col-md-4">
                      <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.8rem' }}>DROP ALTITUDE (FT)</label>
                      <input 
                        type="number" 
                        name="dropAltitude"
                        className="form-control hud-input w-100" 
                        value={formData.dropAltitude}
                        onChange={handleInputChange}
                        required
                        min="500"
                      />
                    </div>

                    {/* Deployment Altitude */}
                    <div className="col-12 col-md-4">
                      <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.8rem' }}>DEPLOYMENT ALTITUDE (FT)</label>
                      <input 
                        type="number" 
                        name="deploymentAltitude"
                        className="form-control hud-input w-100" 
                        value={formData.deploymentAltitude}
                        onChange={handleInputChange}
                        required
                        min="500"
                      />
                    </div>

                    {/* Speed */}
                    <div className="col-12 col-md-4">
                      <label className="form-label font-sans text-secondary fw-semibold mb-1" style={{ fontSize: '0.8rem' }}>EXIT SPEED (KTS)</label>
                      <input 
                        type="number" 
                        name="speed"
                        className="form-control hud-input w-100" 
                        value={formData.speed}
                        onChange={handleInputChange}
                        required
                        min="0"
                      />
                    </div>
                  </div>
                </div>

                <div className="modal-footer border-0 p-0 d-flex gap-2">
                  <button type="button" className="btn btn-outline-secondary px-4 py-2 font-sans" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="hud-btn hud-btn-filled px-4 py-2">
                    {modalMode === 'ADD' ? 'Save Entry' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JumpRecords;
