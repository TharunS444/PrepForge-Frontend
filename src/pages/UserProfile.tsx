import React, { useEffect, useState } from 'react';
import { userAPI } from '../services/api';
import { User as UserIcon, Trophy, Award, Flame, CheckCircle, BarChart2, Star, Clock, LogOut, Code } from 'lucide-react';
import { Link } from 'react-router-dom';

interface UserProfileProps {
  user: any;
  onLogout: () => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({ user, onLogout }) => {
  const [stats, setStats] = useState<any>(null);
  const [badges, setBadges] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, badgesRes] = await Promise.all([
          userAPI.getStats(),
          userAPI.getBadges()
        ]);
        setStats(statsRes.data);
        setBadges(badgesRes.data);
      } catch (err) {
        console.error('Error fetching user stats', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleDownloadReport = async () => {
    try {
      const res = await userAPI.downloadReport();
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `ProgressReport_${user.name}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error('Failed to download report', err);
      alert('Failed to download progress report.');
    }
  };

  if (loading || !stats) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div style={{ color: 'var(--primary)', fontWeight: 600 }}>Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Profile Card */}
      <div className="glass-panel" style={{ padding: '32px', display: 'flex', alignItems: 'center', gap: '32px', flexWrap: 'wrap' }}>
        {/* Left: Avatar & Basic Info */}
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center', flex: 1, minWidth: '300px' }}>
          <div style={{
            width: '90px', height: '90px', borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(16,185,129,0.2))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--text-main)', border: '2px solid rgba(255,255,255,0.1)',
            fontSize: '2.5rem', fontWeight: 800, flexShrink: 0
          }}>
            {user.name.charAt(0)}
          </div>
          
          <div>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '4px' }}>{user.name}</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '8px' }}>{user.email}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <Clock size={14} /> 
              {user.createdAt ? `Joined ${new Date(user.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}` : 'Joined recently'}
            </div>
          </div>
        </div>

        {/* Right: Key Stats & Actions */}
        {user.role !== 'ROLE_ADMIN' && (
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ textAlign: 'center', padding: '16px 24px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>Rank</div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)' }}>#{stats.rank || '-'}</div>
            </div>
            
            <div style={{ textAlign: 'center', padding: '16px 24px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>Score</div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--secondary)' }}>{stats.score}</div>
            </div>

            <div style={{ textAlign: 'center', padding: '16px 24px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>Problems Solved</div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)' }}>{stats.totalSolved}</div>
            </div>

            <div style={{ textAlign: 'center', padding: '16px 24px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>MCQs Completed</div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)' }}>{stats.mcqTestsTaken}</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button onClick={handleDownloadReport} className="lp-btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem', justifyContent: 'center' }}>
                📄 Export Progress Report
              </button>
              <Link to="/profile/submissions" className="glass-button" style={{ textDecoration: 'none', textAlign: 'center', display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', fontSize: '0.85rem' }}>
                <Code size={16} /> View Submissions
              </Link>
              <button 
                onClick={onLogout}
                className="glass-button secondary" 
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', color: '#f87171', fontSize: '0.85rem' }}
              >
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          </div>
        )}
      </div>

      {user.role !== 'ROLE_ADMIN' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          
          {/* Detailed Stats Row 1 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            <div className="glass-panel" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <BarChart2 size={18} color="var(--primary)" /> Coding Progress
              </h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '8px', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-main)' }}>{stats.totalSolved}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Problems Solved</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '8px', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-main)' }}>{stats.totalSubmissions || 0}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Submissions</div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center', background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px' }}>
                <div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#34d399' }}>{stats.easySolved}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Easy</div>
                </div>
                <div style={{ width: '1px', background: 'var(--border-color)' }}></div>
                <div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fbbf24' }}>{stats.mediumSolved}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Medium</div>
                </div>
                <div style={{ width: '1px', background: 'var(--border-color)' }}></div>
                <div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#ef4444' }}>{stats.hardSolved}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Hard</div>
                </div>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Award size={18} color="var(--primary)" /> MCQ Assessment Stats
              </h3>
              <div style={{ display: 'flex', gap: '20px' }}>
                <div style={{ flex: 1, padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>{stats.mcqTestsTaken}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Tests Completed</div>
                </div>
                <div style={{ flex: 1, padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>{stats.mcqAveragePercentage}%</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Average Score</div>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="glass-panel" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
                <Star size={18} color="#fbbf24" /> Achievements
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { id: 'FIRST_SOLVE', title: 'First Solve', icon: '🎯' },
                  { id: 'SOLVED_10', title: '10 Problems Solved', icon: '🥉' },
                  { id: 'SOLVED_50', title: '50 Problems Solved', icon: '🥇' },
                  { id: 'STREAK_7', title: '7 Day Streak', icon: '🔥' },
                  { id: 'TOP_10', title: 'Top 10 Rank', icon: '🏆' },
                  { id: 'FIRST_CONTEST', title: 'First Contest', icon: '⚔️' }
                ].map(badge => {
                  const isUnlocked = badges.some(b => b.badgeType === badge.id);
                  return (
                    <div key={badge.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: isUnlocked ? 'rgba(99,102,241,0.05)' : 'rgba(255,255,255,0.02)', borderRadius: '8px', opacity: isUnlocked ? 1 : 0.5, border: isUnlocked ? '1px solid rgba(99,102,241,0.2)' : '1px solid transparent' }}>
                      <div style={{ fontSize: '1.5rem' }}>{isUnlocked ? badge.icon : '🔒'}</div>
                      <div style={{ fontWeight: 600, color: isUnlocked ? 'var(--text-main)' : 'var(--text-muted)' }}>{badge.title}</div>
                    </div>
                  );
                })}
              </div>
            </div>
            
          </div>

          {/* Right Column: Streaks & Contest History */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            <div className="glass-panel" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px', background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.05), rgba(0,0,0,0.2))' }}>
              <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '16px', borderRadius: '50%', color: '#f59e0b' }}>
                <Flame size={32} />
              </div>
              <div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Current Streak</div>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                  {stats.streak} <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>Days</span>
                </div>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Trophy size={18} color="#f59e0b" /> Contest History
              </h3>
              
              {!stats.contestHistory || stats.contestHistory.length === 0 ? (
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontStyle: 'italic', textAlign: 'center', padding: '20px' }}>
                  No contest participations yet.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
                  {stats.contestHistory.map((ch: any) => (
                    <div key={ch.id} style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontWeight: 700, color: 'var(--text-main)', marginBottom: '4px' }}>{ch.contest.title}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Clock size={12} /> Joined on {new Date(ch.joinedAt).toLocaleDateString()}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--secondary)' }}>{ch.score}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Points</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              <div style={{ textAlign: 'center' }}>
                <Link to="/contests" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  Join Contest →
                </Link>
              </div>
            </div>

            {/* Company Tracks */}
            <div className="glass-panel" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
                <UserIcon size={18} color="var(--primary)" /> Company Tracks
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {stats.companyProgress && Object.entries(stats.companyProgress).map(([company, percentage]: any) => (
                  <div key={company}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '0.85rem', fontWeight: 600 }}>
                      <span>{company}</span>
                      <span style={{ color: 'var(--secondary)' }}>{percentage}%</span>
                    </div>
                    <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', background: 'var(--secondary)', width: `${percentage}%`, borderRadius: '4px' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="glass-panel" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
                <Clock size={18} color="var(--primary)" /> Recent Activity
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', gap: '12px', fontSize: '0.9rem' }}>
                  <div style={{ color: 'var(--primary)' }}>•</div>
                  <div style={{ color: 'var(--text-muted)' }}>Registered account</div>
                </div>
                {stats.recentSubmissions?.slice(0, 3).map((sub: any) => (
                  <div key={`sub-${sub.id}`} style={{ display: 'flex', gap: '12px', fontSize: '0.9rem' }}>
                    <div style={{ color: 'var(--primary)' }}>•</div>
                    <div style={{ color: 'var(--text-muted)' }}>Solved <strong style={{ color: 'var(--text-main)' }}>{sub.question?.title || 'a question'}</strong></div>
                  </div>
                ))}
                {stats.recentResults?.slice(0, 1).map((res: any) => (
                  <div key={`res-${res.id}`} style={{ display: 'flex', gap: '12px', fontSize: '0.9rem' }}>
                    <div style={{ color: 'var(--primary)' }}>•</div>
                    <div style={{ color: 'var(--text-muted)' }}>Completed MCQ Test with {res.score} pts</div>
                  </div>
                ))}
                {stats.contestHistory?.slice(0, 1).map((ch: any) => (
                  <div key={`ch-${ch.id}`} style={{ display: 'flex', gap: '12px', fontSize: '0.9rem' }}>
                    <div style={{ color: 'var(--primary)' }}>•</div>
                    <div style={{ color: 'var(--text-muted)' }}>Joined <strong style={{ color: 'var(--text-main)' }}>{ch.contest.title}</strong></div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      ) : (
        <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', marginTop: '20px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '12px' }}>Admin Dashboard Tools</h2>
          <p style={{ color: 'var(--text-muted)' }}>You are logged in as a Platform Administrator. Your profile does not track student rankings, coding submissions, or test scores.</p>
        </div>
      )}
    </div>
  );
};
