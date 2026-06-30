import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import SystemSelection from './pages/SystemSelection';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import JumpRecords from './pages/JumpRecords';
import Reports from './pages/Reports';
import Analytics from './pages/Analytics';
import JumperInsights from './pages/JumperInsights';

import TestJumpers from './pages/TestJumpers';
import Navbar from './components/Navbar';

// Global Layout Wrap (Full Width Top Nav Layout)
const DashboardLayout = ({ children }) => {
  return (
    <div className="d-flex min-vh-100 flex-column" style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* Top Header Bar with navigation links */}
      <Navbar />

      {/* Main content body stream */}
      <main className="flex-grow-1 p-0 d-flex flex-column main-content-panel">
        <div className="flex-grow-1" style={{ position: 'relative' }}>
          {children}
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public access */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Secure portals */}
          <Route 
            path="/system-selection" 
            element={
              <ProtectedRoute>
                <SystemSelection />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/dashboard/:systemType" 
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Dashboard />
                </DashboardLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/records/:systemType" 
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <JumpRecords />
                </DashboardLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/insights/:systemType" 
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <JumperInsights />
                </DashboardLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/reports/:systemType" 
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Reports />
                </DashboardLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/analytics/:systemType" 
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Analytics />
                </DashboardLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/test-jumpers" 
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <TestJumpers />
                </DashboardLayout>
              </ProtectedRoute>
            } 
          />

          {/* Fallback routing coordinates */}
          <Route path="*" element={<Navigate to="/system-selection" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
