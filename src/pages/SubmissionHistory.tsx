import React, { useEffect, useState } from 'react';
import { submissionAPI } from '../services/api';
import { Clock, CheckCircle, XCircle, Code } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SubmissionHistoryProps {
  user: any;
}

export const SubmissionHistory: React.FC<SubmissionHistoryProps> = ({ user }) => {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedCodeId, setExpandedCodeId] = useState<number | null>(null);

  useEffect(() => {
    const fetchSubmissions = async () => {
      if (!user) return;
      try {
        const res = await submissionAPI.getByUser(user.id);
        setSubmissions(res.data);
      } catch (err) {
        console.error('Error fetching submissions', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSubmissions();
  }, [user]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div style={{ color: 'var(--primary)', fontWeight: 600 }}>Loading submission history...</div>
      </div>
    );
  }

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <Link to="/profile" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem', marginBottom: '8px', display: 'inline-block' }}>
            ← Back to Profile
          </Link>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Clock size={28} color="var(--primary)" />
            Submission History
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Review your past code submissions and solutions.</p>
        </div>
      </div>

      {/* Submissions Table */}
      <div className="glass-panel" style={{ padding: '16px', overflow: 'hidden' }}>
        {submissions.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)', fontStyle: 'italic' }}>
            No submissions found. Start practicing to build your history!
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                {['Problem', 'Language', 'Status', 'Score', 'Submitted At', 'Action'].map(h => (
                  <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {submissions.map(sub => {
                const isAccepted = sub.status === 'ACCEPTED';
                const isExpanded = expandedCodeId === sub.id;

                return (
                  <React.Fragment key={sub.id}>
                    <tr style={{ borderBottom: isExpanded ? 'none' : '1px solid rgba(255,255,255,0.02)' }}>
                      <td style={{ padding: '14px 16px', fontWeight: 700 }}>
                        <Link to={`/practice/${sub.question?.id}`} style={{ color: 'var(--text-main)', textDecoration: 'none' }} className="nav-hover">
                          {sub.question?.title || `Question #${sub.questionId}`}
                        </Link>
                      </td>
                      <td style={{ padding: '14px 16px', color: 'var(--text-muted)' }}>
                        <span style={{ background: 'rgba(255,255,255,0.05)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontFamily: 'monospace' }}>
                          {sub.language}
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{
                          display: 'inline-flex', alignItems: 'center', gap: '6px',
                          color: isAccepted ? '#34d399' : '#f87171',
                          background: isAccepted ? 'rgba(52, 211, 153, 0.1)' : 'rgba(248, 113, 113, 0.1)',
                          padding: '4px 10px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700
                        }}>
                          {isAccepted ? <CheckCircle size={14} /> : <XCircle size={14} />}
                          {sub.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px', fontWeight: 700, color: isAccepted ? 'var(--secondary)' : 'var(--text-muted)' }}>
                        {sub.score}
                      </td>
                      <td style={{ padding: '14px 16px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        {new Date(sub.submittedAt).toLocaleString()}
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <button 
                          onClick={() => setExpandedCodeId(isExpanded ? null : sub.id)}
                          style={{
                            background: 'transparent',
                            border: '1px solid var(--border-color)',
                            color: 'var(--text-main)',
                            padding: '6px 12px',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            fontSize: '0.8rem',
                            transition: 'all 0.2s'
                          }}
                          className="glass-button secondary"
                        >
                          <Code size={14} />
                          {isExpanded ? 'Hide Code' : 'View Code'}
                        </button>
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.02)', background: 'rgba(0,0,0,0.2)' }}>
                        <td colSpan={6} style={{ padding: '20px' }}>
                          <div style={{ background: '#0d1117', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)', position: 'relative' }}>
                            <div style={{ position: 'absolute', top: '10px', right: '10px', fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                              {sub.language}
                            </div>
                            <pre style={{ margin: 0, overflowX: 'auto', color: '#e6edf3', fontFamily: 'monospace', fontSize: '0.85rem', lineHeight: '1.5' }}>
                              <code>{sub.code}</code>
                            </pre>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
