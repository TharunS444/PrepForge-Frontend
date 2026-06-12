import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { questionsAPI, submissionAPI } from '../services/api';
import { Search, Filter, ShieldCheck, ChevronRight, Award, Tag } from 'lucide-react';

interface ProblemsProps {
  user: any;
}

export const Problems: React.FC<ProblemsProps> = ({ user }) => {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState<any[]>([]);
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Search & Filter state
  const [search, setSearch] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('ALL');
  const [companyFilter, setCompanyFilter] = useState('ALL');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const qRes = await questionsAPI.getAll();
        setQuestions(qRes.data);
        
        if (user?.id) {
          const sRes = await submissionAPI.getByUser(user.id);
          setSubmissions(sRes.data);
        }
      } catch (err) {
        console.error('Error fetching questions data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user.id]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div style={{ color: 'var(--primary)', fontWeight: 600 }}>Loading coding challenges...</div>
      </div>
    );
  }

  // Create a set of successfully solved question IDs
  const solvedQuestionIds = new Set(
    submissions
      .filter((s) => s.status === 'ACCEPTED')
      .map((s) => s.question?.id)
  );

  const handleSolve = (id: number) => {
    navigate(`/practice/${id}`);
  };

  // Filter logic
  const filteredQuestions = questions.filter((q) => {
    const matchesSearch = q.title.toLowerCase().includes(search.toLowerCase()) || 
                          q.description.toLowerCase().includes(search.toLowerCase());
    
    const matchesDifficulty = difficultyFilter === 'ALL' || q.difficulty.toUpperCase() === difficultyFilter;
    
    const matchesCompany = companyFilter === 'ALL' || 
                           (q.companyTags && q.companyTags.toLowerCase().includes(companyFilter.toLowerCase()));
    
    return matchesSearch && matchesDifficulty && matchesCompany;
  });

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Title */}
      <div>
        <h1 className="header-gradient" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '6px' }}>
          Coding Practice Arena
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Solve LeetCode-style coding challenges, pass validation test cases, and earn ranks.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="glass-panel" style={{
        padding: '16px 20px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '16px',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        {/* Search */}
        <div style={{ position: 'relative', minWidth: '260px', flex: 1 }}>
          <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '13px' }} />
          <input
            type="text"
            placeholder="Search problems by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="glass-input"
            style={{ paddingLeft: '36px', height: '40px', padding: '8px 16px 8px 36px', fontSize: '0.9rem' }}
          />
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
          {/* Difficulty Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Filter size={14} color="var(--text-muted)" />
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              style={{
                background: '#121622',
                color: 'var(--text-main)',
                border: '1px solid var(--border-color)',
                padding: '8px 12px',
                borderRadius: '6px',
                outline: 'none',
                cursor: 'pointer',
                fontSize: '0.85rem',
                fontWeight: 600
              }}
            >
              <option value="ALL">All Difficulties</option>
              <option value="EASY">Easy</option>
              <option value="MEDIUM">Medium</option>
              <option value="HARD">Hard</option>
            </select>
          </div>

          {/* Company Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Tag size={14} color="var(--text-muted)" />
            <select
              value={companyFilter}
              onChange={(e) => setCompanyFilter(e.target.value)}
              style={{
                background: '#121622',
                color: 'var(--text-main)',
                border: '1px solid var(--border-color)',
                padding: '8px 12px',
                borderRadius: '6px',
                outline: 'none',
                cursor: 'pointer',
                fontSize: '0.85rem',
                fontWeight: 600
              }}
            >
              <option value="ALL">All Company Tracks</option>
              <option value="TCS">TCS Track</option>
              <option value="Infosys">Infosys Track</option>
              <option value="Accenture">Accenture Track</option>
              <option value="Target">Target Track</option>
            </select>
          </div>
        </div>
      </div>

      {/* Problems List Grid / Table */}
      <div className="glass-panel" style={{ overflow: 'hidden', padding: '10px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600 }}>
              <th style={{ padding: '16px' }}>Status</th>
              <th style={{ padding: '16px' }}>Problem Title</th>
              <th style={{ padding: '16px' }}>Difficulty</th>
              <th style={{ padding: '16px' }}>Company Tracks</th>
              <th style={{ padding: '16px', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredQuestions.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ padding: '32px', textAlign: 'center', color: 'var(--text-dark)' }}>
                  No coding challenges matched your filters.
                </td>
              </tr>
            ) : (
              filteredQuestions.map((q) => {
                const isSolved = solvedQuestionIds.has(q.id);
                return (
                  <tr key={q.id} style={{
                    borderBottom: '1px solid rgba(255,255,255,0.02)',
                    fontSize: '0.9rem',
                    transition: 'background var(--transition-speed)',
                  }} className="table-row-hover">
                    {/* Status check */}
                    <td style={{ padding: '16px', width: '80px' }}>
                      {isSolved ? (
                        <ShieldCheck size={20} color="var(--accent-easy)" style={{ filter: 'drop-shadow(0 0 4px var(--accent-easy-glow))' }} />
                      ) : (
                        <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px dashed var(--border-color)' }} />
                      )}
                    </td>

                    {/* Title */}
                    <td style={{ padding: '16px', fontWeight: 700 }}>
                      <span style={{ cursor: 'pointer', color: 'var(--text-main)' }} onClick={() => handleSolve(q.id)}>
                        {q.title}
                      </span>
                    </td>

                    {/* Difficulty */}
                    <td style={{ padding: '16px' }}>
                      <span className={`difficulty-badge ${q.difficulty.toLowerCase()}`}>
                        {q.difficulty}
                      </span>
                    </td>

                    {/* Company Tags */}
                    <td style={{ padding: '16px' }}>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {q.companyTags ? q.companyTags.split(',').map((tag: string, i: number) => (
                          <span key={i} style={{
                            fontSize: '0.7rem',
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid var(--border-color)',
                            color: 'var(--text-muted)',
                            padding: '2px 8px',
                            borderRadius: '4px',
                            fontWeight: 600
                          }}>
                            {tag.trim()}
                          </span>
                        )) : (
                          <span style={{ color: 'var(--text-dark)', fontSize: '0.8rem' }}>General</span>
                        )}
                      </div>
                    </td>

                    {/* Actions */}
                    <td style={{ padding: '16px', textAlign: 'right' }}>
                      <button
                        onClick={() => handleSolve(q.id)}
                        className="glass-button secondary"
                        style={{
                          padding: '6px 12px',
                          fontSize: '0.8rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          border: isSolved ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid var(--border-color)',
                          color: isSolved ? 'var(--accent-easy)' : 'var(--text-main)',
                          background: isSolved ? 'rgba(16, 185, 129, 0.05)' : 'rgba(255,255,255,0.02)'
                        }}
                      >
                        {isSolved ? 'Solve Again' : 'Solve'}
                        <ChevronRight size={12} />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <style>{`
        .table-row-hover:hover {
          background: rgba(255, 255, 255, 0.01) !important;
        }
      `}</style>
    </div>
  );
};
