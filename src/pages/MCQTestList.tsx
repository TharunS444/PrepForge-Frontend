import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { testAPI } from '../services/api';
import { BookOpen, Clock, HelpCircle, CheckCircle2, AlertCircle, Play } from 'lucide-react';

export const MCQTestList: React.FC = () => {
  const navigate = useNavigate();
  const [tests, setTests] = useState<any[]>([]);
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestData = async () => {
      try {
        const tRes = await testAPI.getAll();
        setTests(tRes.data);

        const rRes = await testAPI.getResults();
        setResults(rRes.data);
      } catch (err) {
        console.error('Error fetching MCQ tests data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTestData();
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div style={{ color: 'var(--primary)', fontWeight: 600 }}>Loading MCQ tests...</div>
      </div>
    );
  }

  // Create a map of testId -> best result
  const resultsMap = new Map<number, any>();
  results.forEach((r) => {
    const existing = resultsMap.get(r.test?.id);
    if (!existing || r.score > existing.score) {
      resultsMap.set(r.test?.id, r);
    }
  });

  const handleStart = (id: number) => {
    navigate(`/mcq/${id}`);
  };

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Title */}
      <div>
        <h1 className="header-gradient" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '6px' }}>
          Aptitude & Technical MCQ Tests
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Solve quantitative aptitude, verbal ability, and core technical MCQs under time constraints.
        </p>
      </div>

      {/* Tests Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '24px'
      }}>
        {tests.map((test) => {
          const attempt = resultsMap.get(test.id);
          const isCompleted = !!attempt;

          return (
            <div key={test.id} className="glass-panel" style={{
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              height: '100%'
            }}>
              {/* Category and details */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                  fontSize: '0.75rem',
                  background: 'rgba(6, 182, 212, 0.1)',
                  border: '1px solid rgba(6, 182, 212, 0.2)',
                  color: 'var(--secondary)',
                  padding: '4px 10px',
                  borderRadius: '20px',
                  fontWeight: 700,
                  textTransform: 'uppercase'
                }}>
                  {test.category}
                </span>

                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                  <Clock size={14} />
                  <span>{test.durationMinutes} Mins</span>
                </div>
              </div>

              {/* Title & Description */}
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '6px' }}>{test.title}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  A timed test evaluating your understanding of {test.title.toLowerCase()}.
                </p>
              </div>

              {/* Status info */}
              <div style={{
                marginTop: 'auto',
                paddingTop: '16px',
                borderTop: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                {isCompleted ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-easy)' }}>
                    <CheckCircle2 size={16} />
                    <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                      Completed: <strong>{attempt.score}/{attempt.totalMarks}</strong>
                    </span>
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-dark)' }}>
                    <AlertCircle size={16} />
                    <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Not Attempted</span>
                  </div>
                )}

                <button
                  onClick={() => handleStart(test.id)}
                  className="glass-button"
                  style={{
                    padding: '8px 16px',
                    fontSize: '0.8rem',
                    background: isCompleted ? 'rgba(255,255,255,0.05)' : 'var(--primary)',
                    color: isCompleted ? 'var(--text-main)' : 'white',
                    border: isCompleted ? '1px solid var(--border-color)' : 'none',
                    boxShadow: isCompleted ? 'none' : '0 4px 10px var(--primary-glow)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <Play size={12} fill={isCompleted ? 'none' : 'white'} />
                  {isCompleted ? 'Retake Test' : 'Start Test'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
