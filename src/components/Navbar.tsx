import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Trophy, BookOpen, User, LogOut, Flame, ShieldAlert, Award, Layers, Swords, Bot, UserCircle } from 'lucide-react';

interface NavbarProps {
  user: any;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  if (!user) return null;

  const isAdmin = user.role === 'ROLE_ADMIN';

  const studentNavItems = [
    { id: 'problems', label: 'Practice', icon: BookOpen },
    { id: 'mcq', label: 'MCQs', icon: Award },
    { id: 'contests', label: 'Contests', icon: Swords },
    { id: 'ai-interview', label: 'AI', icon: Bot },
  ];

  const navItems = [
    { id: 'dashboard', label: 'Dash', icon: Layers },
    ...(isAdmin ? [] : studentNavItems),
    { id: 'leaderboard', label: 'Rank', icon: Trophy },
    { id: 'profile', label: 'Profile', icon: UserCircle },
  ];

  return (
    <nav className="glass-panel" style={{
      borderRadius: '0 0 var(--border-radius) var(--border-radius)',
      borderTop: 'none',
      padding: '16px 5%',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 4px 20px rgba(0,0,0,0.4)'
    }}>
      {/* Brand logo */}
      <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: 'inherit' }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
          borderRadius: '8px',
          width: '36px',
          height: '36px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 10px var(--primary-glow)'
        }}>
          <Trophy size={20} color="white" />
        </div>
        <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '0.03em' }}>
          Prep<span style={{ color: 'var(--primary)' }}>Contest</span>
        </span>
      </Link>

      {/* Navigation links (Desktop) */}
      <div className="desktop-nav" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname.startsWith(`/${item.id === 'problems' ? 'practice' : item.id}`);
          const route = item.id === 'problems' ? '/practice' : `/${item.id}`;
          return (
            <Link
              key={item.id}
              to={route}
              style={{
                background: isActive ? 'var(--primary)' : 'transparent',
                border: 'none',
                color: isActive ? 'white' : 'var(--text-muted)',
                padding: '10px 16px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease',
                textDecoration: 'none'
              }}
              className={isActive ? '' : 'nav-hover'}
            >
              <Icon size={16} />
              {item.label}
            </Link>
          );
        })}

        {isAdmin && (
          <Link
            to="/admin"
            style={{
              background: location.pathname === '/admin' ? '#dc2626' : 'rgba(220, 38, 38, 0.15)',
              border: '1px solid rgba(220, 38, 38, 0.3)',
              color: location.pathname === '/admin' ? 'white' : '#f87171',
              padding: '10px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.9rem',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.2s ease',
              marginLeft: '4px',
              textDecoration: 'none'
            }}
          >
            <ShieldAlert size={16} />
            Admin Portal
          </Link>
        )}
      </div>

      {/* User Actions Section */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {/* Streak indicator — students only */}
        {!isAdmin && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'rgba(245, 158, 11, 0.1)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
            color: '#f59e0b',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '0.85rem',
            fontWeight: 700
          }} title="Daily active streak!">
            <Flame size={16} fill="#f59e0b" style={{ animation: 'bounce 2s infinite' }} />
            <span>{user.streak || 0} Days</span>
          </div>
        )}

        {/* User points — students only */}
        {!isAdmin && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'rgba(99, 102, 241, 0.1)',
            border: '1px solid rgba(99, 102, 241, 0.2)',
            color: 'var(--primary)',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '0.85rem',
            fontWeight: 700
          }}>
            <Award size={16} />
            <span>{user.score || 0} pts</span>
          </div>
        )}

        {/* User name card */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          borderLeft: '1px solid var(--border-color)',
          paddingLeft: '16px'
        }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>{user.name}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {isAdmin ? 'Administrator' : 'Student'}
            </div>
          </div>
          
          <button
            onClick={onLogout}
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid var(--border-color)',
              color: '#f87171',
              borderRadius: '8px',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            title="Log Out"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>

      {/* Embedded style tags for micro-animations */}
      <style>{`
        .nav-hover:hover {
          color: var(--text-main) !important;
          background: rgba(255,255,255,0.04) !important;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        @media (max-width: 900px) {
          .desktop-nav {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
};
