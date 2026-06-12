import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { userAPI, contestAPI, leaderboardAPI } from '../services/api';
import { Layers, Flame, Award, CheckCircle, HelpCircle, Activity, ChevronRight, Zap, Target, Star, Medal, Clock, Briefcase } from 'lucide-react';

interface DashboardProps {
  user: any;
  updateUserStats: () => void;
}



export const Dashboard: React.FC<DashboardProps> = ({ user, updateUserStats }) => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<any>(null);
  const [badges, setBadges] = useState<any[]>([]);
  const [activeContest, setActiveContest] = useState<any>(null);
  const [globalRank, setGlobalRank] = useState<number | null>(null);
  const [totalUsers, setTotalUsers] = useState<number>(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await userAPI.getStats();
        setStats(res.data);
        const badgesRes = await userAPI.getBadges();
        setBadges(badgesRes.data || []);
        
        // Fetch true rank
        try {
          const lbRes = await leaderboardAPI.getRankings();
          setTotalUsers(lbRes.data.length || 1);
          const rankIndex = lbRes.data.findIndex((u: any) => u.id === user.id);
          if (rankIndex >= 0) setGlobalRank(rankIndex + 1);
        } catch (e) {}

        // Fetch active contest
        try {
          const contestRes = await contestAPI.getAllContests();
          const active = contestRes.data.find((c: any) => !c.endTime || new Date(c.endTime) > new Date());
          setActiveContest(active);
        } catch (e) {}

        updateUserStats(); // Fetch fresh score/streak in parent Navbar
      } catch (err) {
        console.error('Error fetching dashboard stats', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div style={{ color: 'var(--primary)', fontWeight: 600 }}>Loading Dashboard...</div>
      </div>
    );
  }

  // Fallbacks
  const easySolved = stats?.easySolved || 0;
  const mediumSolved = stats?.mediumSolved || 0;
  const hardSolved = stats?.hardSolved || 0;
  const totalSolved = stats?.totalSolved || 0;
  const mcqTestsTaken = stats?.mcqTestsTaken || 0;
  const mcqAveragePercentage = stats?.mcqAveragePercentage || 0;
  const recentSubmissions = stats?.recentSubmissions || [];
  const recentResults = stats?.recentResults || [];
  const latestBadge = badges.length > 0 ? badges[0] : null;

  const currentScore = user?.score || 0;

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* Welcome Banner */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="header-gradient" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '6px' }}>
            Hello, {user?.name}!
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Track your analytics, practice aptitude, solve challenges, and check your rank.
          </p>
        </div>
      </div>

      {/* NEW WIDGETS ROW: Rank, Contest, Track, Achievements */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
        
        {/* Rank Card */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.1))', border: '1px solid rgba(99,102,241,0.2)' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>Global Rank</div>
          {globalRank !== null ? (
            <>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                <span style={{ fontSize: '1.5rem', color: '#8b5cf6', fontWeight: 800 }}>#</span>
                <span style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--text-main)', lineHeight: 1 }}>{globalRank}</span>
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-dark)', marginTop: '8px' }}>Top {Math.max(1, Math.round((globalRank / totalUsers) * 100))}% of users</div>
            </>
          ) : (
            <>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '8px', lineHeight: 1.2 }}>Not Ranked<br/>Yet</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', maxWidth: '140px' }}>Solve your first problem to enter the leaderboard</div>
            </>
          )}
        </div>

        {/* Upcoming Contest */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <Zap size={16} color="#f59e0b" />
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#f59e0b' }}>Upcoming Contest</span>
          </div>
          {activeContest ? (
            <>
              <div style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '4px' }}>{activeContest.title}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '16px' }}>
                <Clock size={12} /> {new Date(activeContest.startTime || Date.now()).toLocaleString()}
              </div>
              <button className="lp-btn-primary" style={{ padding: '8px', fontSize: '0.85rem', width: '100%', justifyContent: 'center', borderRadius: '8px' }} onClick={() => navigate(`/contest/${activeContest.id}`)}>
                Join Now
              </button>
            </>
          ) : (
            <>
              <div style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '4px', color: 'var(--text-muted)' }}>No Active Contests</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '16px' }}>
                Check back later
              </div>
              <button className="glass-button secondary" disabled style={{ opacity: 0.5, padding: '8px', fontSize: '0.85rem', width: '100%', justifyContent: 'center', borderRadius: '8px' }}>
                Waiting...
              </button>
            </>
          )}
        </div>

        {/* Company Track (Static placeholder updated to reflect real problems solved if possible, otherwise dynamic based on totalSolved) */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <Briefcase size={16} color="#06b6d4" />
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#06b6d4' }}>Active Track</span>
          </div>
          <div style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '4px' }}>General Prep</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
              <span>Progress</span> <span>{Math.min(100, totalSolved * 5)}%</span>
            </div>
            <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px' }}>
              <div style={{ width: `${Math.min(100, totalSolved * 5)}%`, height: '100%', background: '#06b6d4', borderRadius: '3px' }}></div>
            </div>
          </div>
          <button className="glass-button secondary" style={{ width: '100%', padding: '6px', fontSize: '0.85rem', borderRadius: '8px' }} onClick={() => navigate('/practice')}>
            Continue Track
          </button>
        </div>

        {/* Achievements Preview & Recent */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Medal size={16} color="#10b981" />
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#10b981' }}>Achievements</span>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1, zIndex: 1 }}>
            {badges.length === 0 ? (
               <>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                   <div style={{ background: 'rgba(255,255,255,0.05)', padding: '6px', borderRadius: '8px' }}>🔒</div> First Solve
                 </div>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                   <div style={{ background: 'rgba(255,255,255,0.05)', padding: '6px', borderRadius: '8px' }}>🔒</div> 7 Day Streak
                 </div>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                   <div style={{ background: 'rgba(255,255,255,0.05)', padding: '6px', borderRadius: '8px' }}>🔒</div> 100 Points
                 </div>
               </>
            ) : (
               badges.slice(0, 3).map((b: any) => (
                 <div key={b.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>
                   <div style={{ background: 'rgba(16,185,129,0.1)', padding: '6px', borderRadius: '8px', border: '1px solid rgba(16,185,129,0.2)' }}>{b.icon}</div> 
                   {b.title}
                 </div>
               ))
            )}
          </div>
          
          {/* Recent Badge Toast / Highlight */}
          {latestBadge && (
             <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px dashed var(--border-color)' }}>
               <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px', fontWeight: 700 }}>Recent Unlock</div>
               <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(90deg, rgba(245,158,11,0.1), transparent)', padding: '8px', borderRadius: '6px', borderLeft: '3px solid #f59e0b' }}>
                 <span style={{ fontSize: '1.2rem' }}>{latestBadge.icon}</span>
                 <div>
                   <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>{latestBadge.title}</div>
                   <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{new Date(latestBadge.unlockedAt).toLocaleDateString()}</div>
                 </div>
               </div>
             </div>
          )}
        </div>
      </div>

      {/* Stats Cards Row */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '20px'
      }}>
        {/* Card 1: Score */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{
            background: 'rgba(99, 102, 241, 0.1)',
            borderRadius: '12px',
            width: '50px',
            height: '50px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--primary)'
          }}>
            <Award size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Cumulative Score</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{user?.score || 0} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>pts</span></div>
          </div>
        </div>

        {/* Card 2: Streak */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{
            background: 'rgba(245, 158, 11, 0.1)',
            borderRadius: '12px',
            width: '50px',
            height: '50px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#f59e0b'
          }}>
            <Flame size={24} fill="#f59e0b" />
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Active Streak</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{user?.streak || 0} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Days</span></div>
          </div>
        </div>

        {/* Card 3: Coding Solved */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{
            background: 'rgba(16, 185, 129, 0.1)',
            borderRadius: '12px',
            width: '50px',
            height: '50px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent-easy)'
          }}>
            <CheckCircle size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Coding Questions</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{totalSolved} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Solved</span></div>
          </div>
        </div>

        {/* Card 4: MCQ Tests */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{
            background: 'rgba(6, 182, 212, 0.1)',
            borderRadius: '12px',
            width: '50px',
            height: '50px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--secondary)'
          }}>
            <HelpCircle size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Aptitude MCQ Tests</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{mcqTestsTaken} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Completed</span></div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass-panel" style={{ padding: '20px 28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Quick Actions</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 500 }}>Jump straight into preparation</div>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              className="lp-btn-primary"
              style={{ padding: '10px 22px', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}
              onClick={() => navigate('/practice')}
            >
              💻 Solve Problem
            </button>
            <button
              className="glass-button secondary"
              style={{ padding: '10px 22px', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}
              onClick={() => navigate('/mcq')}
            >
              📝 Take MCQ Test
            </button>
            <button
              className="glass-button secondary"
              style={{ padding: '10px 22px', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}
              onClick={() => navigate('/contests')}
            >
              ⚡ Join Contest
            </button>
          </div>
        </div>
      </div>

      {/* Middle Row: Coding Breakdown & Chart */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '24px'
      }} className="responsive-middle">
        
        {/* Coding breakdown panel */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={18} color="var(--primary)" />
            Coding Progress Breakdown
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '10px' }}>
            {/* Easy Bar */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
                <span style={{ fontWeight: 600, color: 'var(--accent-easy)' }}>Easy Challenges</span>
                <span style={{ fontWeight: 700 }}>{easySolved} Solved</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.03)', borderRadius: '4px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                <div style={{ width: `${Math.min((easySolved / 20) * 100, 100)}%`, height: '100%', background: 'var(--accent-easy)', borderRadius: '4px' }} />
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-dark)', marginTop: '4px' }}>Target: 20 Questions</div>
            </div>

            {/* Medium Bar */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
                <span style={{ fontWeight: 600, color: 'var(--accent-medium)' }}>Medium Challenges</span>
                <span style={{ fontWeight: 700 }}>{mediumSolved} Solved</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.03)', borderRadius: '4px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                <div style={{ width: `${Math.min((mediumSolved / 15) * 100, 100)}%`, height: '100%', background: 'var(--accent-medium)', borderRadius: '4px' }} />
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-dark)', marginTop: '4px' }}>Target: 15 Questions</div>
            </div>

            {/* Hard Bar */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
                <span style={{ fontWeight: 600, color: 'var(--accent-hard)' }}>Hard Challenges</span>
                <span style={{ fontWeight: 700 }}>{hardSolved} Solved</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.03)', borderRadius: '4px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                <div style={{ width: `${Math.min((hardSolved / 5) * 100, 100)}%`, height: '100%', background: 'var(--accent-hard)', borderRadius: '4px' }} />
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-dark)', marginTop: '4px' }}>Target: 5 Questions</div>
            </div>
          </div>

          <div style={{
            marginTop: 'auto',
            background: 'rgba(255,255,255,0.02)',
            padding: '16px',
            borderRadius: '8px',
            border: '1px solid var(--border-color)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Aptitude Avg Rating</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--secondary)' }}>{mcqAveragePercentage}%</div>
            </div>
            <button className="glass-button secondary" style={{ padding: '8px 12px', fontSize: '0.8rem' }} onClick={() => navigate('/mcq')}>
              Attempt Test
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Row: Recent Activity Log */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '24px'
      }} className="responsive-bottom">
        
        {/* Recent Coding Submissions */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Recent Code Submissions</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {recentSubmissions.length === 0 ? (
              <div style={{ color: 'var(--text-dark)', fontSize: '0.85rem', padding: '16px 0' }}>No coding attempts yet.</div>
            ) : (
              recentSubmissions.map((sub: any) => (
                <div key={sub.id} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px',
                  background: 'rgba(255,255,255,0.01)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px'
                }}>
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>{sub.question?.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                      {sub.language} • {new Date(sub.submittedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    color: sub.status === 'ACCEPTED' ? 'var(--accent-easy)' : 'var(--accent-hard)',
                    background: sub.status === 'ACCEPTED' ? 'var(--accent-easy-glow)' : 'var(--accent-hard-glow)',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    border: `1px solid ${sub.status === 'ACCEPTED' ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)'}`
                  }}>
                    {sub.status}
                  </span>
                </div>
              ))
            )}
          </div>

          <button className="glass-button secondary" style={{ marginTop: 'auto', alignSelf: 'flex-start', fontSize: '0.8rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }} onClick={() => navigate('/practice')}>
            Browse Problems
            <ChevronRight size={14} />
          </button>
        </div>

        {/* Recent MCQ Test Results */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Recent MCQ Results</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {recentResults.length === 0 ? (
              <div style={{ color: 'var(--text-dark)', fontSize: '0.85rem', padding: '16px 0' }}>No MCQ tests taken yet.</div>
            ) : (
              recentResults.map((res: any) => (
                <div key={res.id} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px',
                  background: 'rgba(255,255,255,0.01)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px'
                }}>
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>{res.test?.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Category: {res.test?.category} • {new Date(res.completedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--secondary)' }}>{res.score}/{res.totalMarks}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Correct</div>
                  </div>
                </div>
              ))
            )}
          </div>

          <button className="glass-button secondary" style={{ marginTop: 'auto', alignSelf: 'flex-start', fontSize: '0.8rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }} onClick={() => navigate('/mcq')}>
            View All Tests
            <ChevronRight size={14} />
          </button>
        </div>

      </div>

      <style>{`
        @media (max-width: 1200px) {
          .glass-panel[style*="grid-template-columns: repeat(4"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 900px) {
          .responsive-middle, .responsive-bottom, .glass-panel[style*="grid-template-columns: repeat(4"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
