import React, { useEffect, useState } from 'react';
import { leaderboardAPI } from '../services/api';
import { Trophy, Medal, Award, Flame, Crown, TrendingUp } from 'lucide-react';

interface LeaderboardProps {
  user: any;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ user }) => {
  const [rankings, setRankings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRankings = async () => {
      try {
        const res = await leaderboardAPI.getRankings();
        setRankings(res.data);
      } catch (err) {
        console.error('Error fetching leaderboard', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRankings();
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div style={{ color: 'var(--primary)', fontWeight: 600 }}>Loading rankings...</div>
      </div>
    );
  }

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown size={20} fill="#f59e0b" color="#f59e0b" />;
    if (rank === 2) return <Medal size={20} fill="#9ca3af" color="#9ca3af" />;
    if (rank === 3) return <Medal size={20} fill="#cd7c2f" color="#cd7c2f" />;
    return <span style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-muted)' }}>#{rank}</span>;
  };

  const getRankStyle = (rank: number) => {
    if (rank === 1) return {
      background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.12) 0%, rgba(245, 158, 11, 0.04) 100%)',
      border: '1px solid rgba(245, 158, 11, 0.3)',
      boxShadow: '0 4px 20px rgba(245, 158, 11, 0.08)'
    };
    if (rank === 2) return {
      background: 'linear-gradient(135deg, rgba(156, 163, 175, 0.08) 0%, rgba(156, 163, 175, 0.02) 100%)',
      border: '1px solid rgba(156, 163, 175, 0.2)'
    };
    if (rank === 3) return {
      background: 'linear-gradient(135deg, rgba(205, 124, 47, 0.08) 0%, rgba(205, 124, 47, 0.02) 100%)',
      border: '1px solid rgba(205, 124, 47, 0.2)'
    };
    return {};
  };

  const myRank = rankings.findIndex(u => u.id === user?.id) + 1;

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 className="header-gradient" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '6px' }}>
            Global Leaderboard
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Ranking based on cumulative coding + MCQ points. Only students are ranked.
          </p>
        </div>
        {myRank > 0 && user?.role !== 'ROLE_ADMIN' && (
          <div className="glass-panel" style={{ padding: '16px 24px', textAlign: 'center', minWidth: '140px' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '4px' }}>Your Rank</div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)' }}>#{myRank}</div>
          </div>
        )}
      </div>

      {/* Top 3 Podium */}
      {rankings.length >= 3 && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.2fr 1fr',
          gap: '16px',
          marginBottom: '8px',
          alignItems: 'flex-end'
        }}>
          {/* 2nd place */}
          <div className="glass-panel" style={{
            padding: '24px',
            textAlign: 'center',
            background: 'linear-gradient(135deg, rgba(156, 163, 175, 0.08) 0%, rgba(156, 163, 175, 0.02) 100%)',
            border: '1px solid rgba(156, 163, 175, 0.2)',
            order: 1
          }}>
            <div style={{ fontSize: '0.8rem', color: '#9ca3af', fontWeight: 800, marginBottom: '8px' }}>2nd Place</div>
            <Medal size={32} fill="#9ca3af" color="#9ca3af" style={{ marginBottom: '10px' }} />
            <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>{rankings[1]?.name}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{rankings[1]?.score} pts</div>
          </div>

          {/* 1st place - middle, taller */}
          <div className="glass-panel" style={{
            padding: '28px 24px',
            textAlign: 'center',
            background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.12) 0%, rgba(245, 158, 11, 0.04) 100%)',
            border: '1px solid rgba(245, 158, 11, 0.35)',
            boxShadow: '0 0 30px rgba(245, 158, 11, 0.1)',
            order: 2
          }}>
            <div style={{ fontSize: '0.8rem', color: '#f59e0b', fontWeight: 800, marginBottom: '8px' }}>🏆 Champion</div>
            <Crown size={36} fill="#f59e0b" color="#f59e0b" style={{ marginBottom: '10px' }} />
            <div style={{ fontWeight: 800, fontSize: '1.15rem' }}>{rankings[0]?.name}</div>
            <div style={{ color: '#f59e0b', fontSize: '1rem', fontWeight: 700, marginTop: '4px' }}>{rankings[0]?.score} pts</div>
          </div>

          {/* 3rd place */}
          <div className="glass-panel" style={{
            padding: '24px',
            textAlign: 'center',
            background: 'linear-gradient(135deg, rgba(205, 124, 47, 0.08) 0%, rgba(205, 124, 47, 0.02) 100%)',
            border: '1px solid rgba(205, 124, 47, 0.2)',
            order: 3
          }}>
            <div style={{ fontSize: '0.8rem', color: '#cd7c2f', fontWeight: 800, marginBottom: '8px' }}>3rd Place</div>
            <Medal size={32} fill="#cd7c2f" color="#cd7c2f" style={{ marginBottom: '10px' }} />
            <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>{rankings[2]?.name}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{rankings[2]?.score} pts</div>
          </div>
        </div>
      )}

      {/* Full Rankings Table */}
      <div className="glass-panel" style={{ overflow: 'hidden', padding: '8px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <th style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 700, textAlign: 'left', textTransform: 'uppercase' }}>Rank</th>
              <th style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 700, textAlign: 'left', textTransform: 'uppercase' }}>Player</th>
              <th style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 700, textAlign: 'center', textTransform: 'uppercase' }}>Solved</th>
              <th style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 700, textAlign: 'center', textTransform: 'uppercase' }}>Streak</th>
              <th style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 700, textAlign: 'right', textTransform: 'uppercase' }}>Total Points</th>
            </tr>
          </thead>
          <tbody>
            {rankings.map((rankedUser, idx) => {
              const rank = idx + 1;
              const isCurrentUser = rankedUser.id === user?.id;
              const rankStyle = getRankStyle(rank);

              return (
                <tr key={rankedUser.id} style={{
                  borderBottom: '1px solid rgba(255,255,255,0.02)',
                  ...rankStyle,
                  background: isCurrentUser
                    ? 'rgba(99, 102, 241, 0.08)'
                    : (rankStyle as any).background || 'transparent',
                  border: isCurrentUser ? '1px solid rgba(99, 102, 241, 0.3)' : (rankStyle as any).border || 'none'
                }}>
                  {/* Rank */}
                  <td style={{ padding: '16px', width: '70px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px' }}>
                      {getRankIcon(rank)}
                    </div>
                  </td>

                  {/* User info */}
                  <td style={{ padding: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        background: `hsl(${(rankedUser.id * 47) % 360}, 60%, 45%)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: '1rem',
                        color: 'white',
                        flexShrink: 0
                      }}>
                        {rankedUser.name?.[0]?.toUpperCase() || '?'}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                          {rankedUser.name}
                          {isCurrentUser && (
                            <span style={{
                              marginLeft: '8px',
                              fontSize: '0.7rem',
                              background: 'rgba(99, 102, 241, 0.15)',
                              border: '1px solid rgba(99, 102, 241, 0.3)',
                              color: 'var(--primary)',
                              padding: '2px 8px',
                              borderRadius: '10px',
                              fontWeight: 700
                            }}>You</span>
                          )}
                        </div>
                        <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
                          {rankedUser.score >= 100 && <span title="Centurion Badge" style={{ background: 'rgba(245, 158, 11, 0.2)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.65rem', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.3)' }}>🏆 Centurion</span>}
                          {rankedUser.streak >= 3 && <span title="Hot Streak" style={{ background: 'rgba(239, 68, 68, 0.2)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.65rem', color: '#ef4444', border: '1px solid rgba(239,68,68,0.3)' }}>🔥 Streak: {rankedUser.streak}</span>}
                          {rankedUser.score < 100 && rankedUser.streak < 3 && <span style={{ color: 'var(--text-muted)', fontSize: '0.65rem' }}>Novice</span>}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Solved */}
                  <td style={{ padding: '16px', textAlign: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                      <span style={{ fontSize: '0.85rem' }}>✅</span>
                      <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--accent-easy)' }}>
                        {rankedUser.totalSolved || 0}
                      </span>
                    </div>
                  </td>

                  {/* Streak */}
                  <td style={{ padding: '16px', textAlign: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                      <Flame size={14} color={rankedUser.streak > 5 ? '#f59e0b' : 'var(--text-dark)'} fill={rankedUser.streak > 5 ? '#f59e0b' : 'none'} />
                      <span style={{ fontWeight: 700, fontSize: '0.9rem', color: rankedUser.streak > 5 ? '#f59e0b' : 'var(--text-muted)' }}>
                        {rankedUser.streak || 0}
                      </span>
                    </div>
                  </td>

                  {/* Points */}
                  <td style={{ padding: '16px', textAlign: 'right' }}>
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: rank <= 3 ? '#f59e0b' : 'var(--text-main)',
                      fontWeight: 800,
                      fontSize: '1rem'
                    }}>
                      <TrendingUp size={14} />
                      {rankedUser.score}
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>pts</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
