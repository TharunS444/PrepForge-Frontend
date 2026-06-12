import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

interface ProtectedRouteProps {
  user: any;
  loading: boolean;
  children: React.ReactNode;
  requireAdmin?: boolean;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ user, loading, children, requireAdmin = false }) => {
  const location = useLocation();

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#0a0a0f' }}>
        <div style={{ color: 'var(--primary)', fontWeight: 600 }}>Authenticating...</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname + location.search)}`} replace />;
  }

  if (requireAdmin && user.role !== 'ROLE_ADMIN') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', background: '#0a0a0f', color: '#e2e8f0' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, color: '#ef4444' }}>403</h1>
        <p style={{ fontSize: '1.2rem', color: '#94a3b8' }}>Access Denied. Admins only.</p>
        <button 
          onClick={() => window.location.href = '/dashboard'}
          style={{ marginTop: '20px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: 'white', padding: '10px 24px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 600 }}
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  // Prevent admins from accessing student routes (optional, but requested earlier)
  if (!requireAdmin && user.role === 'ROLE_ADMIN' && location.pathname !== '/admin' && location.pathname !== '/profile') {
      return <Navigate to="/admin" replace />;
  }

  return <>{children}</>;
};
