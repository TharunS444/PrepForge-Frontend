import React, { useEffect, useState } from 'react';
import { adminAPI, questionsAPI, testAPI, leaderboardAPI, aiAPI } from '../services/api';
import { ShieldAlert, Users, BookOpen, HelpCircle, PlusCircle, Trash2, Edit, ChevronDown, ChevronUp, Bot, Activity, Award } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar, CartesianGrid } from 'recharts';

export const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'questions' | 'tests' | 'ai'>('overview');
  const [questions, setQuestions] = useState<any[]>([]);
  const [tests, setTests] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Forms
  const [showAddQuestion, setShowAddQuestion] = useState(false);
  const [showAddTest, setShowAddTest] = useState(false);
  const [newQuestion, setNewQuestion] = useState({
    title: '', difficulty: 'EASY', description: '', sampleInput: '', sampleOutput: '', companyTags: ''
  });
  const [aiTopic, setAiTopic] = useState('Dynamic Programming');
  const [aiDifficulty, setAiDifficulty] = useState('MEDIUM');
  const [newTest, setNewTest] = useState({ title: '', durationMinutes: 10, category: 'Aptitude' });
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [qRes, tRes, uRes, analyticsRes] = await Promise.all([
          questionsAPI.getAll(),
          testAPI.getAll(),
          leaderboardAPI.getRankings(),
          adminAPI.getAnalytics()
        ]);
        setQuestions(qRes.data);
        setTests(tRes.data);
        setUsers(uRes.data);
        setAnalytics(analyticsRes.data);
      } catch (err) {
        console.error('Error fetching admin data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleAddQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await questionsAPI.create(newQuestion);
      setQuestions(prev => [...prev, res.data]);
      setNewQuestion({ title: '', difficulty: 'EASY', description: '', sampleInput: '', sampleOutput: '', companyTags: '' });
      setShowAddQuestion(false);
      showSuccess('Coding question added successfully!');
    } catch (err: any) {
      alert(err.response?.data || 'Failed to add question');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteQuestion = async (id: number) => {
    if (!window.confirm('Delete this question? This is irreversible.')) return;
    try {
      await questionsAPI.delete(id);
      setQuestions(prev => prev.filter(q => q.id !== id));
      showSuccess('Question deleted.');
    } catch (err) {
      alert('Failed to delete question');
    }
  };

  const handleAddTest = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await testAPI.createTest(newTest);
      setTests(prev => [...prev, res.data]);
      setNewTest({ title: '', durationMinutes: 10, category: 'Aptitude' });
      setShowAddTest(false);
      showSuccess('MCQ test created successfully!');
    } catch (err: any) {
      alert(err.response?.data || 'Failed to create test');
    } finally {
      setSaving(false);
    }
  };

  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleGenerateAI = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await aiAPI.generateQuestion({ topic: aiTopic, difficulty: aiDifficulty });
      setNewQuestion(res.data);
      setActiveTab('questions');
      setShowAddQuestion(true);
      showSuccess('AI generated problem successfully! You can now edit and save it.');
    } catch (err: any) {
      alert(err.response?.data || 'Failed to generate question');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
      <div style={{ color: 'var(--primary)', fontWeight: 600 }}>Loading admin panel...</div>
    </div>
  );

  const tabs = [
    { id: 'overview', label: 'Overview', icon: ShieldAlert },
    { id: 'questions', label: 'Coding Questions', icon: BookOpen },
    { id: 'tests', label: 'MCQ Tests', icon: HelpCircle },
    { id: 'ai', label: 'AI Generator', icon: Bot },
  ];

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Title */}
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <ShieldAlert size={28} color="#f87171" />
          <span style={{ background: 'linear-gradient(135deg, #f87171 0%, var(--accent-hard) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Admin Dashboard
          </span>
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Manage platform content, users, and analytics.</p>
      </div>

      {/* Success Toast */}
      {successMsg && (
        <div style={{
          background: 'rgba(16, 185, 129, 0.12)',
          border: '1px solid rgba(16, 185, 129, 0.25)',
          color: '#34d399',
          padding: '12px 20px',
          borderRadius: '8px',
          fontWeight: 600,
          fontSize: '0.9rem'
        }}>
          ✓ {successMsg}
        </div>
      )}

      {/* Tab Navigation */}
      <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '2px' }}>
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              style={{
                background: 'transparent',
                border: 'none',
                borderBottom: isActive ? '2px solid var(--primary)' : '2px solid transparent',
                color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                padding: '10px 20px',
                cursor: 'pointer',
                fontWeight: 700,
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s',
                marginBottom: '-1px'
              }}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            {[
              { label: 'Total Users', value: analytics?.totalUsers || users.length, icon: Users, color: 'var(--primary)' },
              { label: 'Total Submissions', value: analytics?.totalSubmissions || 0, icon: Activity, color: 'var(--secondary)' },
              { label: 'Coding Questions', value: analytics?.totalProblems || questions.length, icon: BookOpen, color: 'var(--accent-easy)' },
              { label: 'Active Contests', value: analytics?.activeContests || 0, icon: Award, color: 'var(--accent-medium)' },
            ].map(stat => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="glass-panel" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <div style={{ background: `${stat.color}1a`, borderRadius: '12px', width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: stat.color }}>
                    <Icon size={24} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>{stat.label}</div>
                    <div style={{ fontSize: '2rem', fontWeight: 800 }}>{stat.value}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
            {/* Charts Panel */}
            <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Activity size={18} color="var(--primary)" />
                Platform Activity (7 Days)
              </h3>
              
              <div style={{ height: '240px', width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={analytics?.submissionsPerDay || []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorSub" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: '#1e2333', borderColor: 'var(--border-color)', borderRadius: '8px', fontSize: '0.8rem' }}
                      itemStyle={{ color: 'var(--primary)', fontWeight: 600 }}
                    />
                    <Area type="monotone" dataKey="count" name="Submissions" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorSub)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div style={{ height: '200px', width: '100%', marginTop: '10px' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '16px' }}>New User Registrations</h4>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analytics?.userRegistrations || []} margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                    <RechartsTooltip 
                      cursor={{fill: 'rgba(255,255,255,0.05)'}}
                      contentStyle={{ backgroundColor: '#1e2333', borderColor: 'var(--border-color)', borderRadius: '8px', fontSize: '0.8rem' }}
                    />
                    <Bar dataKey="count" name="Signups" fill="var(--secondary)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Top Solvers Panel */}
            <div className="glass-panel" style={{ padding: '20px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                <Award size={18} color="var(--accent-easy)" />
                Top Performers
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {(analytics?.topSolvers || []).map((solver: any, idx: number) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ 
                        width: '28px', height: '28px', borderRadius: '50%', 
                        background: idx === 0 ? 'rgba(245, 158, 11, 0.2)' : idx === 1 ? 'rgba(156, 163, 175, 0.2)' : idx === 2 ? 'rgba(180, 83, 9, 0.2)' : 'rgba(255,255,255,0.05)',
                        color: idx === 0 ? '#f59e0b' : idx === 1 ? '#9ca3af' : idx === 2 ? '#b45309' : 'var(--text-muted)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.8rem'
                      }}>
                        {idx + 1}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{solver.name}</div>
                      </div>
                    </div>
                    <div style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '0.9rem' }}>
                      {solver.score} <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>pts</span>
                    </div>
                  </div>
                ))}
                {(analytics?.topSolvers?.length || 0) === 0 && (
                  <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem', padding: '20px' }}>
                    No solvers yet.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Users table */}
          <div className="glass-panel" style={{ padding: '16px', overflow: 'hidden' }}>
            <h3 style={{ padding: '8px', fontSize: '1rem', fontWeight: 700, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Users size={16} color="var(--primary)" />
              Registered Users
            </h3>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  {['ID', 'Name', 'Email', 'Role', 'Score', 'Streak'].map(h => (
                    <th key={h} style={{ padding: '10px 12px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                    <td style={{ padding: '12px' }}>{u.id}</td>
                    <td style={{ padding: '12px', fontWeight: 700 }}>{u.name}</td>
                    <td style={{ padding: '12px', color: 'var(--text-muted)' }}>{u.email}</td>
                    <td style={{ padding: '12px' }}>
                      <span style={{
                        fontSize: '0.72rem', fontWeight: 700, padding: '3px 8px', borderRadius: '10px',
                        background: u.role === 'ROLE_ADMIN' ? 'rgba(239,68,68,0.1)' : 'rgba(99,102,241,0.1)',
                        color: u.role === 'ROLE_ADMIN' ? '#f87171' : 'var(--primary)',
                        border: u.role === 'ROLE_ADMIN' ? '1px solid rgba(239,68,68,0.2)' : '1px solid rgba(99,102,241,0.2)'
                      }}>
                        {u.role === 'ROLE_ADMIN' ? 'Admin' : 'Student'}
                      </span>
                    </td>
                    <td style={{ padding: '12px', fontWeight: 700, color: 'var(--secondary)' }}>{u.score}</td>
                    <td style={{ padding: '12px', color: 'var(--text-muted)' }}>🔥 {u.streak}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Questions Tab */}
      {activeTab === 'questions' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button className="glass-button" onClick={() => setShowAddQuestion(!showAddQuestion)} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <PlusCircle size={16} />
              Add New Question
              {showAddQuestion ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>

          {/* Add Question Form */}
          {showAddQuestion && (
            <div className="glass-panel" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '20px' }}>New Coding Question</h3>
              <form onSubmit={handleAddQuestion} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Title *</label>
                  <input value={newQuestion.title} onChange={e => setNewQuestion({...newQuestion, title: e.target.value})} className="glass-input" placeholder="e.g. Two Sum" required />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Difficulty *</label>
                  <select value={newQuestion.difficulty} onChange={e => setNewQuestion({...newQuestion, difficulty: e.target.value})} className="glass-input" style={{ background: '#121622', cursor: 'pointer' }}>
                    <option value="EASY">Easy (+10 pts)</option>
                    <option value="MEDIUM">Medium (+20 pts)</option>
                    <option value="HARD">Hard (+50 pts)</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Company Tags</label>
                  <input value={newQuestion.companyTags} onChange={e => setNewQuestion({...newQuestion, companyTags: e.target.value})} className="glass-input" placeholder="TCS, Infosys, Target" />
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Problem Description *</label>
                  <textarea value={newQuestion.description} onChange={e => setNewQuestion({...newQuestion, description: e.target.value})} className="glass-input" rows={6} placeholder="Write full problem statement here..." required style={{ resize: 'vertical', fontFamily: 'monospace', fontSize: '0.85rem' }} />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Sample Input</label>
                  <textarea value={newQuestion.sampleInput} onChange={e => setNewQuestion({...newQuestion, sampleInput: e.target.value})} className="glass-input" rows={3} placeholder="Sample input..." style={{ resize: 'vertical', fontFamily: 'monospace', fontSize: '0.85rem' }} />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Sample Output</label>
                  <textarea value={newQuestion.sampleOutput} onChange={e => setNewQuestion({...newQuestion, sampleOutput: e.target.value})} className="glass-input" rows={3} placeholder="Expected output..." style={{ resize: 'vertical', fontFamily: 'monospace', fontSize: '0.85rem' }} />
                </div>
                <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '8px' }}>
                  <button type="button" className="glass-button secondary" onClick={() => setShowAddQuestion(false)}>Cancel</button>
                  <button type="submit" className="glass-button" disabled={saving}>{saving ? 'Saving...' : 'Save Question'}</button>
                </div>
              </form>
            </div>
          )}

          {/* Questions Table */}
          <div className="glass-panel" style={{ padding: '10px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  {['#', 'Title', 'Difficulty', 'Company Tags', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {questions.map((q, idx) => (
                  <tr key={q.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                    <td style={{ padding: '14px 16px', color: 'var(--text-dark)' }}>{idx + 1}</td>
                    <td style={{ padding: '14px 16px', fontWeight: 700 }}>{q.title}</td>
                    <td style={{ padding: '14px 16px' }}><span className={`difficulty-badge ${q.difficulty.toLowerCase()}`}>{q.difficulty}</span></td>
                    <td style={{ padding: '14px 16px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>{q.companyTags || '—'}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <button onClick={() => handleDeleteQuestion(q.id)} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171', borderRadius: '6px', padding: '6px 10px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', fontWeight: 600 }}>
                        <Trash2 size={12} /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tests Tab */}
      {activeTab === 'tests' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button className="glass-button" onClick={() => setShowAddTest(!showAddTest)} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <PlusCircle size={16} />
              Create MCQ Test
              {showAddTest ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>

          {/* Add Test Form */}
          {showAddTest && (
            <div className="glass-panel" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '20px' }}>New MCQ Test</h3>
              <form onSubmit={handleAddTest} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Test Title *</label>
                  <input value={newTest.title} onChange={e => setNewTest({...newTest, title: e.target.value})} className="glass-input" placeholder="e.g. Java Core Assessment" required />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Duration (Minutes)</label>
                  <input type="number" min={5} max={120} value={newTest.durationMinutes} onChange={e => setNewTest({...newTest, durationMinutes: parseInt(e.target.value)})} className="glass-input" />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Category</label>
                  <select value={newTest.category} onChange={e => setNewTest({...newTest, category: e.target.value})} className="glass-input" style={{ background: '#121622', cursor: 'pointer' }}>
                    <option value="Aptitude">Aptitude</option>
                    <option value="Technical">Technical</option>
                    <option value="Verbal">Verbal</option>
                  </select>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px' }}>
                  <button type="button" className="glass-button secondary" onClick={() => setShowAddTest(false)}>Cancel</button>
                  <button type="submit" className="glass-button" disabled={saving}>{saving ? 'Creating...' : 'Create Test'}</button>
                </div>
              </form>
            </div>
          )}

          {/* Tests Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
            {tests.map(test => (
              <div key={test.id} className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.7rem', background: 'rgba(6, 182, 212, 0.1)', border: '1px solid rgba(6, 182, 212, 0.2)', color: 'var(--secondary)', padding: '3px 8px', borderRadius: '10px', fontWeight: 700 }}>
                    {test.category}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>⏱ {test.durationMinutes} mins</span>
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{test.title}</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-dark)' }}>ID: #{test.id} — Add MCQ questions to this test via the API.</p>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* AI Generator Tab */}
      {activeTab === 'ai' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-easy)' }}>
              <Bot size={20} /> AI Question Generator
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
              Use our Gemini AI model to automatically generate new coding challenges with descriptions and sample inputs/outputs.
            </p>

            <form onSubmit={handleGenerateAI} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', maxWidth: '600px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Topic</label>
                <input value={aiTopic} onChange={e => setAiTopic(e.target.value)} className="glass-input" placeholder="e.g. Trees, SQL, Java Threads" required />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Target Difficulty</label>
                <select value={aiDifficulty} onChange={e => setAiDifficulty(e.target.value)} className="glass-input" style={{ background: '#121622', cursor: 'pointer' }}>
                  <option value="EASY">Easy</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HARD">Hard</option>
                </select>
              </div>
              <div style={{ gridColumn: '1 / -1', marginTop: '8px' }}>
                <button type="submit" className="glass-button" disabled={saving} style={{ width: '100%', padding: '14px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-easy)', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                  {saving ? 'Generating with AI...' : '✨ Generate Question'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
