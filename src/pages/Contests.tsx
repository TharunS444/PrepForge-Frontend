import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { contestAPI } from '../services/api';
import { Trophy, Clock, Users, ArrowRight } from 'lucide-react';

interface ContestsProps {
  user: any;
}

export const Contests: React.FC<ContestsProps> = ({ user }) => {
  const navigate = useNavigate();
  const [contests, setContests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState<'ALL' | 'LIVE' | 'UPCOMING' | 'COMPLETED'>('ALL');

  useEffect(() => {
    const fetchContests = async () => {
      try {
        const res = await contestAPI.getAllContests();
        setContests(res.data);
      } catch (err) {
        console.error('Error fetching contests', err);
      } finally {
        setLoading(false);
      }
    };
    fetchContests();
  }, []);

  const handleJoin = async (id: number) => {
    try {
      await contestAPI.joinContest(id);
    } catch (err: any) {
      if (err.response?.data !== 'User already joined this contest') {
        console.error('Error joining contest', err);
      }
    }
    navigate(`/contest/${id}`);
  };

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
      <div style={{ color: 'var(--primary)', fontWeight: 600 }}>Loading contests...</div>
    </div>
  );

  const now = new Date();
  
  const filteredContests = contests.filter(contest => {
    const start = new Date(contest.startTime);
    const end = new Date(contest.endTime);
    const isActive = now >= start && now <= end;
    const isUpcoming = now < start;
    const isPast = now > end;

    if (activeTab === 'LIVE') return isActive;
    if (activeTab === 'UPCOMING') return isUpcoming;
    if (activeTab === 'COMPLETED') return isPast;
    return true; // ALL
  });

  const getTabCount = (tab: string) => {
    return contests.filter(contest => {
      const start = new Date(contest.startTime);
      const end = new Date(contest.endTime);
      if (tab === 'LIVE') return now >= start && now <= end;
      if (tab === 'UPCOMING') return now < start;
      if (tab === 'COMPLETED') return now > end;
      return true;
    }).length;
  };

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h1 className="header-gradient" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '6px' }}>
          Live Contests
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Compete with others in real-time, solve problems, and climb the live leaderboard.
        </p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '12px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
        {['ALL', 'LIVE', 'UPCOMING', 'COMPLETED'].map(tab => {
          const count = getTabCount(tab);
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              style={{
                background: isActive ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                border: isActive ? '1px solid var(--primary)' : '1px solid transparent',
                color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                padding: '8px 16px',
                borderRadius: '8px',
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s'
              }}
            >
              {tab === 'LIVE' && <span style={{ 
                width: '8px', 
                height: '8px', 
                borderRadius: '50%', 
                background: '#ef4444',
                boxShadow: '0 0 8px #ef4444'
              }}></span>}
              {tab.charAt(0) + tab.slice(1).toLowerCase()}
              <span style={{ 
                background: isActive ? 'var(--primary)' : 'rgba(255,255,255,0.1)', 
                color: isActive ? '#fff' : 'var(--text-muted)',
                padding: '2px 8px', 
                borderRadius: '12px', 
                fontSize: '0.75rem' 
              }}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
        {filteredContests.length === 0 ? (
          <div style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>No contests found for this category.</div>
        ) : (
          filteredContests.map(contest => {
            const now = new Date();
            const start = new Date(contest.startTime);
            const end = new Date(contest.endTime);
            const isActive = now >= start && now <= end;
            const isUpcoming = now < start;
            const isPast = now > end;

            return (
              <div key={contest.id} className="glass-panel" style={{ 
                padding: '24px', 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '16px',
                border: isActive ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid var(--border-color)',
                boxShadow: isActive ? '0 0 20px rgba(16, 185, 129, 0.05)' : 'none'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ 
                    fontSize: '0.75rem', 
                    fontWeight: 700, 
                    padding: '4px 10px', 
                    borderRadius: '12px',
                    background: isActive ? 'rgba(16, 185, 129, 0.1)' : isUpcoming ? 'rgba(99, 102, 241, 0.1)' : 'rgba(156, 163, 175, 0.1)',
                    color: isActive ? '#34d399' : isUpcoming ? 'var(--primary)' : 'var(--text-muted)',
                    border: isActive ? '1px solid rgba(16, 185, 129, 0.2)' : isUpcoming ? '1px solid rgba(99, 102, 241, 0.2)' : '1px solid rgba(156, 163, 175, 0.2)'
                  }}>
                    {isActive ? 'LIVE NOW' : isUpcoming ? 'UPCOMING' : 'ENDED'}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 600 }}>
                    <Clock size={14} />
                    {contest.durationMinutes} mins
                  </div>
                </div>

                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '4px' }}>{contest.title}</h3>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    {start.toLocaleDateString()} at {start.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-dark)', fontSize: '0.85rem' }}>
                  <Trophy size={14} color="#f59e0b" />
                  <span>{contest.questions?.length || 0} Problems</span>
                </div>

                <div style={{ marginTop: 'auto', paddingTop: '16px' }}>
                  <button 
                    onClick={() => handleJoin(contest.id)}
                    disabled={isPast}
                    className="glass-button" 
                    style={{ 
                      width: '100%', 
                      display: 'flex', 
                      justifyContent: 'center', 
                      alignItems: 'center', 
                      gap: '8px',
                      background: isActive ? 'rgba(16, 185, 129, 0.1)' : '',
                      color: isActive ? '#34d399' : '',
                      opacity: isPast ? 0.5 : 1
                    }}
                  >
                    {isActive ? 'Enter Contest Arena' : isUpcoming ? 'Register' : 'View Leaderboard'}
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
