import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import './index.css';

import { Navbar } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { Problems } from './pages/Problems';
import { ProblemDetails } from './pages/ProblemDetails';
import { MCQTestList } from './pages/MCQTestList';
import { MCQTestActive } from './pages/MCQTestActive';
import { Leaderboard } from './pages/Leaderboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { Contests } from './pages/Contests';
import { ContestActive } from './pages/ContestActive';
import { AIInterview } from './pages/AIInterview';
import { ForgotPassword } from './pages/ForgotPassword';
import { ResetPassword } from './pages/ResetPassword';
import { UserProfile } from './pages/UserProfile';
import { LandingPage } from './pages/LandingPage';
import { SubmissionHistory } from './pages/SubmissionHistory';
import { userAPI } from './services/api';

const AppContent: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  // Restore session on page refresh
  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (token && savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        handleLogout();
      }
    }
    setLoading(false);
  }, []);

  const handleLoginSuccess = (token: string, userData: any) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  // Refresh user data from server (score, streak)
  const refreshUserStats = async () => {
    if (!user) return;
    try {
      const res = await userAPI.getProfile();
      const freshUser = res.data;
      setUser(freshUser);
      localStorage.setItem('user', JSON.stringify(freshUser));
    } catch (err) {
      console.error('Could not refresh user stats', err);
    }
  };

  // Pages that need fullscreen layout (no navbar)
  const isFullScreenPage = 
    location.pathname === '/login' || 
    location.pathname === '/register' || 
    location.pathname === '/forgot-password' || 
    location.pathname === '/reset-password' || 
    location.pathname === '/';

  return (
    <div className="app-container">
      {!isFullScreenPage && (
        <Navbar user={user} onLogout={handleLogout} />
      )}

      <div className={isFullScreenPage ? "full-screen" : "main-content"}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage user={user} />} />
          <Route path="/login" element={!user ? <Login onLoginSuccess={handleLoginSuccess} /> : <Navigate to="/dashboard" />} />
          <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/leaderboard" element={<Leaderboard user={user} />} />
          <Route path="/about" element={<Navigate to="/" replace />} />

          {/* Protected Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute user={user} loading={loading}>
              <Dashboard user={user} updateUserStats={refreshUserStats} />
            </ProtectedRoute>
          } />

          <Route path="/practice" element={
            <ProtectedRoute user={user} loading={loading}>
              <Problems user={user} />
            </ProtectedRoute>
          } />

          <Route path="/practice/:questionId" element={
            <ProtectedRoute user={user} loading={loading}>
              <ProblemDetails onSubmissionSuccess={refreshUserStats} />
            </ProtectedRoute>
          } />

          <Route path="/mcq" element={
            <ProtectedRoute user={user} loading={loading}>
              <MCQTestList />
            </ProtectedRoute>
          } />

          <Route path="/mcq/:testId" element={
            <ProtectedRoute user={user} loading={loading}>
              <MCQTestActive onTestSubmitSuccess={refreshUserStats} />
            </ProtectedRoute>
          } />

          <Route path="/contests" element={
            <ProtectedRoute user={user} loading={loading}>
              <Contests user={user} />
            </ProtectedRoute>
          } />

          <Route path="/contest/:contestId" element={
            <ProtectedRoute user={user} loading={loading}>
              <ContestActive user={user} />
            </ProtectedRoute>
          } />

          <Route path="/ai-interview" element={
            <ProtectedRoute user={user} loading={loading}>
              <AIInterview />
            </ProtectedRoute>
          } />

          <Route path="/profile/submissions" element={
            <ProtectedRoute user={user} loading={loading}>
              <SubmissionHistory user={user} />
            </ProtectedRoute>
          } />

          <Route path="/profile" element={
            <ProtectedRoute user={user} loading={loading}>
              <UserProfile user={user} onLogout={handleLogout} />
            </ProtectedRoute>
          } />

          <Route path="/tracks/:company" element={
            <ProtectedRoute user={user} loading={loading}>
              <div style={{ padding: '40px', textAlign: 'center' }}>
                <h2 style={{ fontSize: '2rem', color: '#6366f1' }}>Coming Soon</h2>
                <p>The company-specific preparation track will be available soon.</p>
              </div>
            </ProtectedRoute>
          } />

          {/* Admin Route */}
          <Route path="/admin" element={
            <ProtectedRoute user={user} loading={loading} requireAdmin={true}>
              <AdminDashboard />
            </ProtectedRoute>
          } />

          {/* Fallback */}
          <Route path="*" element={<Navigate to={user ? "/dashboard" : "/"} replace />} />
        </Routes>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
