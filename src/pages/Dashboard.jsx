import React, { useState, useEffect } from 'react';
import { useParams, NavLink } from 'react-router-dom';
import { reportService } from '../services/reportService';
import { getTotalTestJumpers } from '../services/testJumpersService';
import {
  Users,
  Compass,
  TrendingUp,
  Award,
  Layers,
  ArrowRight
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar
} from 'recharts';

const COLORS = ['#2563eb', '#16a34a', '#d97706', '#dc2626', '#8b5cf6', '#06b6d4'];

const Dashboard = () => {
  const { systemType } = useParams();
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [totalTestJumpers, setTotalTestJumpers] = useState(0);

  useEffect(() => {
    const loadMetrics = async () => {
      setLoading(true);
      const data = await reportService.getSystemMetrics(systemType);
      setMetrics(data);
      setLoading(false);
    };

    loadMetrics();
    // Fetch total test jumpers count
    const loadTestJumpers = async () => {
      const count = await getTotalTestJumpers();
      setTotalTestJumpers(count);
    };
    loadTestJumpers();
  }, [systemType]);

  if (loading) {
    return (
      <div className="text-center p-5 text-muted font-sans">
        <div className="spinner-border spinner-border-sm text-primary me-2"></div>
        Compiling tactical system dashboard analytics...
      </div>
    );
  }

  const {
    totalJumpers,
    totalJumps,
    avgDropAltitude,
    avgDeploymentAltitude,
    jumpTypeDistribution,
    agencyDistribution,
    aircraftUsage,
    monthlyTrend,
    highestAltitudeJumps
  } = metrics;

  return (
    <div className="container-fluid py-4 bg-light" style={{ minHeight: 'calc(100vh - 70px)' }}>

      {/* 1. Header Information */}
      <div className="hud-card bg-white mb-4">
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
          <div>
            <h4 className="m-0 text-dark fw-bold">{systemType} Operational Enclave</h4>
            <small className="text-muted font-sans">Strategic telemetric telemetry and deployment analytics</small>
          </div>
          <NavLink
            to={`/records/${systemType}`}
            className="hud-btn hud-btn-filled d-flex align-items-center gap-2 py-2 fs-sm text-decoration-none"
          >
            <span>Manage Jump Records</span>
            <ArrowRight size={15} />
          </NavLink>
        </div>
      </div>

      {/* 2. Summary Metric Cards Row */}
      <div className="row g-3 mb-4">
        {/* Card 1: Total Jumpers */}
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="hud-card h-100 bg-white">
            <div className="d-flex align-items-center justify-content-between">
              <div>
                <h6 className="text-muted font-sans fw-bold mb-1" style={{ fontSize: '0.75rem' }}>Total Jumpers</h6>
                <h3 className="text-dark font-sans m-0 fw-bold">{totalJumpers}</h3>
              </div>
              <div className="p-3 rounded-circle bg-light border" style={{ color: 'var(--color-blue)' }}>
                <Users size={20} />
              </div>
            </div>
            <div className="mt-3 font-sans text-muted" style={{ fontSize: '0.75rem' }}>
              <span className="text-primary fw-semibold">Unique operatives</span> logged in system
            </div>
          </div>
        </div>

        {/* Card 2: Jumper Insights */}
        <div className="col-12 col-sm-6 col-xl-3">
          <NavLink to={`/insights/${systemType}`} className="hud-card h-100 bg-white hud-card-clickable">
            <div className="d-flex align-items-center justify-content-between">
              <div>
                <h6 className="text-muted font-sans fw-bold mb-1" style={{ fontSize: '0.75rem' }}>JUMPER INSIGHTS</h6>
                <h6 className="text-dark font-sans m-0 fw-bold" style={{ fontSize: '0.85rem' }}>View Details</h6>
              </div>
              <div className="p-3 rounded-circle bg-light border" style={{ color: 'var(--color-blue)' }}>
                <Award size={20} />
              </div>
            </div>
            <div className="mt-3 font-sans text-muted" style={{ fontSize: '0.75rem' }}>
              <span className="text-primary fw-semibold">Click to explore</span> jumper records
            </div>
          </NavLink>
        </div>
        {/* Card 3: Test Jumpers */}
        <div className="col-12 col-sm-6 col-xl-3">
          <NavLink to="/test-jumpers" className="hud-card h-100 bg-white hud-card-clickable">
            <div className="d-flex align-items-center justify-content-between">
              <div>
                <h6 className="text-muted font-sans fw-bold mb-1" style={{ fontSize: '0.75rem' }}>TEST JUMPERS</h6>
                <h3 className="text-dark font-sans m-0 fw-bold" style={{ fontSize: '1.5rem' }}>{totalTestJumpers}</h3>
              </div>
              <div className="p-3 rounded-circle bg-light border" style={{ color: 'var(--color-blue)' }}>
                <Layers size={20} />
              </div>
            </div>
            <div className="mt-3 font-sans text-muted" style={{ fontSize: '0.75rem' }}>
              <span className="text-primary fw-semibold">Click to view</span> test jumper records
            </div>
          </NavLink>
        </div>
      </div>

      {/* 3. Charts Row 1: Monthly Trend & Jump Type Distribution */}
      <div className="row g-4 mb-4">
        {/* Monthly Trend Area Chart */}
        <div className="col-12 col-xl-8">
          <div className="hud-card bg-white h-100">
            <div className="border-bottom pb-2 mb-3">
              <h5 className="m-0 font-sans text-dark fw-bold" style={{ fontSize: '1rem' }}>Monthly Jump Trend</h5>
              <small className="text-muted font-sans">Number of completed drops logged per month</small>
            </div>

            <div className="chart-wrapper" style={{ width: '100%', height: '280px' }}>
              {monthlyTrend.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyTrend} margin={{ top: 10, right: 20, left: 20, bottom: 30 }}>
                    <defs>
                      <linearGradient id="colorJumps" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="month"
                      stroke="#94a3b8"
                      tick={{ fontSize: 11, fontFamily: 'Inter', fill: '#475569' }}
                      label={{ value: 'Month', position: 'insideBottom', offset: -15, style: { fontSize: '12px', fill: '#1e3a8a', fontFamily: 'Inter', fontWeight: 600 } }}
                    />
                    <YAxis
                      stroke="#94a3b8"
                      tick={{ fontSize: 11, fontFamily: 'Inter', fill: '#475569' }}
                      label={{ value: 'No. of Jumps', angle: -90, position: 'insideLeft', offset: 10, style: { fontSize: '12px', fill: '#1e3a8a', fontFamily: 'Inter', fontWeight: 600 } }}
                    />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '4px' }}
                      labelStyle={{ color: '#1e3a8a', fontFamily: 'Inter', fontWeight: 'bold' }}
                      itemStyle={{ color: '#334155', fontFamily: 'Inter' }}
                    />
                    <Area type="monotone" dataKey="count" stroke="#2563eb" strokeWidth={2.5} dot={{ r: 4, fill: '#2563eb' }} activeDot={{ r: 6 }} fillOpacity={1} fill="url(#colorJumps)" name="Drops Logged" />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="d-flex align-items-center justify-content-center h-100 text-muted font-sans">
                  No monthly trend data available.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Jump Type Distribution Pie Chart */}
        <div className="col-12 col-xl-4">
          <div className="hud-card bg-white h-100">
            <div className="border-bottom pb-2 mb-3">
              <h5 className="m-0 font-sans text-dark fw-bold" style={{ fontSize: '1rem' }}>Jump Type Distribution</h5>
              <small className="text-muted font-sans">Breakdown by exit method</small>
            </div>

            <div style={{ width: '100%', height: '260px' }}>
              {jumpTypeDistribution.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart margin={{ top: 20, right: 20, bottom: 10, left: 20 }}>
                    <Pie
                      data={jumpTypeDistribution}
                      cx="50%"
                      cy="45%"
                      outerRadius={70}
                      dataKey="value"
                      labelLine={{ stroke: '#475569', strokeWidth: 1 }}
                      label={({ name, percent, x, y, midAngle }) => (
                        <text
                          x={x}
                          y={y}
                          fill="#1e3a8a"
                          textAnchor={x > 0 ? 'start' : 'end'}
                          dominantBaseline="central"
                          style={{ fontSize: '11px', fontFamily: 'Inter', fontWeight: 600 }}
                        >
                          {`${(percent * 100).toFixed(0)}%`}
                        </text>
                      )}
                      style={{ outline: 'none' }}
                    >
                      {jumpTypeDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '4px' }}
                      itemStyle={{ color: '#334155', fontFamily: 'Inter', fontSize: '12px' }}
                    />
                    <Legend
                      verticalAlign="bottom"
                      height={36}
                      iconType="circle"
                      iconSize={8}
                      formatter={(value) => <span style={{ fontSize: '11px', fontFamily: 'Inter', color: '#475569' }}>{value}</span>}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="d-flex align-items-center justify-content-center h-100 text-muted font-sans">
                  No jump types recorded.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 4. Charts Row 2: Agency & Aircraft Distribution */}
      <div className="row g-4 mb-4">
        {/* Agency Distribution Bar Chart */}
        <div className="col-12 col-xl-6">
          <div className="hud-card bg-white h-100">
            <div className="border-bottom pb-2 mb-3">
              <h5 className="m-0 font-sans text-dark fw-bold" style={{ fontSize: '1rem' }}>Agency Distribution</h5>
              <small className="text-muted font-sans">Jump count comparison by military branch/agency</small>
            </div>

            <div style={{ width: '100%', height: '220px' }}>
              {agencyDistribution.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={agencyDistribution} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <XAxis dataKey="name" stroke="#94a3b8" style={{ fontSize: '11px', fontFamily: 'Inter' }} />
                    <YAxis stroke="#94a3b8" style={{ fontSize: '11px', fontFamily: 'Inter' }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '4px' }}
                      itemStyle={{ color: '#334155', fontFamily: 'Inter' }}
                    />
                    <Bar dataKey="value" fill="#16a34a" name="Jumps Logged" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="d-flex align-items-center justify-content-center h-100 text-muted font-sans">
                  No agency statistics available.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Aircraft Usage Distribution */}
        <div className="col-12 col-xl-6">
          <div className="hud-card bg-white h-100">
            <div className="border-bottom pb-2 mb-3">
              <h5 className="m-0 font-sans text-dark fw-bold" style={{ fontSize: '1rem' }}>Aircraft Usage</h5>
              <small className="text-muted font-sans">Allocation of flight platforms deployed</small>
            </div>

            <div style={{ width: '100%', height: '220px' }}>
              {aircraftUsage.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={aircraftUsage} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <XAxis dataKey="name" stroke="#94a3b8" style={{ fontSize: '11px', fontFamily: 'Inter' }} />
                    <YAxis stroke="#94a3b8" style={{ fontSize: '11px', fontFamily: 'Inter' }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '4px' }}
                      itemStyle={{ color: '#334155', fontFamily: 'Inter' }}
                    />
                    <Bar dataKey="value" fill="#2563eb" name="Jumps Logged" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="d-flex align-items-center justify-content-center h-100 text-muted font-sans">
                  No aircraft usage stats available.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
