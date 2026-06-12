import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { contestAPI } from '../services/api';
import { Trophy, Clock, PlayCircle, Users } from 'lucide-react';

interface ContestActiveProps {
  user: any;
}

export const ContestActive: React.FC<ContestActiveProps> = ({ user }) => {
  const { contestId } = useParams();
  const navigate = useNavigate();
  const [contest, setContest] = useState<any>(null);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContestData = async () => {
      try {
        const [cRes, lRes] = await Promise.all([
          contestAPI.getContest(Number(contestId)),
          contestAPI.getLeaderboard(Number(contestId))
        ]);
        setContest(cRes.data);
        setLeaderboard(lRes.data);
      } catch (err) {
        console.error('Error fetching active contest', err);
      } finally {
        setLoading(false);
      }
    };
    fetchContestData();
    
    // Refresh leaderboard every 10s
    const interval = setInterval(async () => {
      try {
        const res = await contestAPI.getLeaderboard(Number(contestId));
        setLeaderboard(res.data);
      } catch (err) {
        console.error('Failed to refresh leaderboard', err);
      }
    }, 10000);
    return () => clearInterval(interval);
  }, [contestId]);

  if (loading || !contest) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
      <div style={{ color: 'var(--primary)', fontWeight: 600 }}>Loading contest arena...</div>
    </div>
  );

  const handleSolve = (qId: number) => {
    navigate(`/practice/${qId}`);
  };

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <button onClick={() => navigate('/contests')} style={{ background: 'transparent', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', marginBottom: '12px' }}>
            ← Back to Contests
          </button>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '6px' }}>{contest.title}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 600 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={16} /> {contest.durationMinutes} minutes</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Users size={16} /> {leaderboard.length} Participants</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '24px' }}>
        
        {/* Left: Problem List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
            Contest Problems
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {contest.questions?.map((q: any, idx: number) => (
              <div key={q.id} className="glass-panel" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 700, marginBottom: '4px' }}>Problem {String.fromCharCode(65 + idx)}</div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{q.title}</h4>
                  <span className={`difficulty-badge ${q.difficulty.toLowerCase()}`} style={{ marginTop: '8px', display: 'inline-block' }}>{q.difficulty}</span>
                </div>
                <button 
                  onClick={() => handleSolve(q.id)}
                  className="glass-button" 
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px' }}
                >
                  <PlayCircle size={16} />
                  Solve
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Live Leaderboard */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Trophy size={18} color="#f59e0b" /> Live Leaderboard
          </h3>
          
          <div className="glass-panel" style={{ overflow: 'hidden' }}>
            {leaderboard.length === 0 ? (
              <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>No participants yet.</div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <tbody>
                  {leaderboard.map((participant, idx) => (
                    <tr key={participant.id} style={{ 
                      borderBottom: '1px solid rgba(255,255,255,0.02)',
                      background: participant.user.id === user.id ? 'rgba(99, 102, 241, 0.08)' : 'transparent'
                    }}>
                      <td style={{ padding: '12px 16px', fontWeight: 700, color: idx < 3 ? '#f59e0b' : 'var(--text-muted)', width: '40px' }}>
                        #{idx + 1}
                      </td>
                      <td style={{ padding: '12px 16px', fontWeight: participant.user.id === user.id ? 800 : 600 }}>
                        {participant.user.name}
                      </td>
                      <td style={{ padding: '12px 16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        {participant.questionsSolved || 0} <span style={{fontSize: '0.75rem'}}>solved</span>
                      </td>
                      <td style={{ padding: '12px 16px', textAlign: 'right', fontWeight: 800, color: 'var(--secondary)' }}>
                        {participant.score}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
