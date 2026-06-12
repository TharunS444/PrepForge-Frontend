import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const useCountUp = (target: number, duration: number = 2000, start: boolean = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
};

export const LandingPage: React.FC<{ user: any }> = ({ user }) => {
  const navigate = useNavigate();
  const [statsVisible, setStatsVisible] = useState(false);
  const [lbVisible, setLbVisible] = useState(false);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [scrollY, setScrollY] = useState(0);
  const statsRef = useRef<HTMLDivElement>(null);
  const lbRef = useRef<HTMLDivElement>(null);

  const codingProblems = useCountUp(500, 2000, statsVisible);
  const mcqTests = useCountUp(100, 1800, statsVisible);
  const weeklyContests = useCountUp(25, 1500, statsVisible);
  const companyTracks = useCountUp(10, 1200, statsVisible);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setStatsVisible(true);
    }, { threshold: 0.3 });
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setLbVisible(true);
    }, { threshold: 0.3 });
    if (lbRef.current) observer.observe(lbRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    import('../services/api').then(({ leaderboardAPI }) => {
      leaderboardAPI.getRankings().then(res => {
        setLeaderboard(res.data.slice(0, 5));
      }).catch(err => console.error(err));
    });
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const features = [
    { icon: '💻', title: 'Coding Challenges', desc: 'Practice company-focused coding problems from beginner to advanced level.', color: '#6366f1' },
    { icon: '📝', title: 'Aptitude & MCQ Tests', desc: 'Sharpen quantitative, logical reasoning, verbal ability, and technical MCQs.', color: '#10b981' },
    { icon: '⚡', title: 'Live Coding Contests', desc: 'Compete against peers and improve problem-solving speed under pressure.', color: '#f59e0b' },
    { icon: '🏆', title: 'Leaderboard Rankings', desc: 'Track your position among top performers and stay motivated.', color: '#ef4444' },
    { icon: '📊', title: 'Progress Analytics', desc: 'Monitor daily streaks, solved questions, and performance trends.', color: '#8b5cf6' },
    { icon: '🤖', title: 'AI Interview Simulator', desc: 'Practice HR and technical interviews with instant AI-powered feedback.', color: '#06b6d4' },
  ];

  const companies = [
    { name: 'TCS', color: '#6366f1', bg: 'rgba(99,102,241,0.08)', border: 'rgba(99,102,241,0.25)', tags: ['Aptitude', 'Coding', 'Interview Questions'], logo: '🔵' },
    { name: 'Infosys', color: '#10b981', bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.25)', tags: ['DSA', 'System Fundamentals', 'Mock Assessments'], logo: '🟢' },
    { name: 'Accenture', color: '#f59e0b', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.25)', tags: ['Coding', 'Cognitive Tests', 'Technical Interviews'], logo: '🟡' },
    { name: 'Target', color: '#ef4444', bg: 'rgba(239,68,68,0.08)', border: 'rgba(239,68,68,0.25)', tags: ['Java', 'Spring Boot', 'SQL', 'Problem Solving'], logo: '🔴' },
  ];

  // Dynamic Leaderboard array is now fetched from API

  const testimonials = [
    { text: '"The coding contests helped me improve my problem-solving skills significantly. Cleared the coding round in my first attempt!"', name: 'Student A', role: 'Computer Science, Final Year', avatar: 'A' },
    { text: '"The company-specific tracks made placement preparation much easier. Everything I needed was in one place."', name: 'Student B', role: 'Information Technology, Final Year', avatar: 'B' },
    { text: '"The AI interview simulator gave me confidence before real interviews. Highly recommend for mock practice!"', name: 'Student C', role: 'Electronics & CS, Final Year', avatar: 'C' },
  ];

  const techStack = [
    { name: 'React', icon: '⚛️', color: '#61dafb', desc: 'Frontend UI' },
    { name: 'Spring Boot', icon: '☕', color: '#6db33f', desc: 'Backend APIs' },
    { name: 'MySQL', icon: '🐬', color: '#4479a1', desc: 'Database' },
    { name: 'JWT Auth', icon: '🔐', color: '#f59e0b', desc: 'Security' },
    { name: 'REST APIs', icon: '🔗', color: '#8b5cf6', desc: 'Architecture' },
    { name: 'Recharts', icon: '📈', color: '#ef4444', desc: 'Visualization' },
  ];

  const trustedCompanies = ['TCS', 'Infosys', 'Accenture', 'Cognizant', 'Target', 'Capgemini'];

  return (
    <div style={{ background: '#0a0a0f', color: '#e2e8f0', fontFamily: "'Inter', -apple-system, sans-serif", overflowX: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .lp-btn-primary {
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          color: white; border: none; padding: 14px 32px; border-radius: 12px;
          font-weight: 700; font-size: 1rem; cursor: pointer;
          box-shadow: 0 0 30px rgba(99,102,241,0.4);
          transition: all 0.3s ease; display: inline-flex; align-items: center; gap: 8px;
        }
        .lp-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 0 50px rgba(99,102,241,0.6); }
        .lp-btn-secondary {
          background: rgba(255,255,255,0.05); color: #e2e8f0;
          border: 1px solid rgba(255,255,255,0.15); padding: 14px 32px; border-radius: 12px;
          font-weight: 600; font-size: 1rem; cursor: pointer; transition: all 0.3s ease;
          display: inline-flex; align-items: center; gap: 8px;
        }
        .lp-btn-secondary:hover { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.3); transform: translateY(-2px); }
        .glass-card {
          background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px; backdrop-filter: blur(10px); transition: all 0.4s ease;
        }
        .glass-card:hover { background: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.15); transform: translateY(-4px); }
        .section-title { font-size: 2.5rem; font-weight: 800; text-align: center; margin-bottom: 16px; }
        .section-sub { color: #94a3b8; text-align: center; font-size: 1.05rem; margin-bottom: 60px; max-width: 600px; margin-left: auto; margin-right: auto; }
        .gradient-text { background: linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        @keyframes pulse-glow { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideInLeft { from { opacity: 0; transform: translateX(-40px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes barGrow { from { width: 0%; } to { width: var(--bar-width); } }
        @keyframes scrollLogos { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .fade-in-up { animation: fadeInUp 0.7s ease forwards; }
        .nav-link { color: #94a3b8; text-decoration: none; font-weight: 500; font-size: 0.95rem; cursor: pointer; transition: color 0.2s; }
        .nav-link:hover { color: #e2e8f0; }
        .lb-row-animated { animation: slideInLeft 0.5s ease forwards; opacity: 0; }
        .progress-bar-animated { animation: barGrow 1.5s ease forwards; width: 0; }
        @media (max-width: 768px) {
          .hero-heading { font-size: 2.2rem !important; }
          .hero-stats { grid-template-columns: repeat(2,1fr) !important; }
          .features-grid { grid-template-columns: 1fr !important; }
          .company-grid { grid-template-columns: repeat(2,1fr) !important; }
          .desktop-nav { display: none !important; }
          .split-section { grid-template-columns: 1fr !important; }
          .dashboard-preview { grid-template-columns: 1fr !important; }
          .tech-grid { grid-template-columns: repeat(2,1fr) !important; }
          .testimonials-grid { grid-template-columns: 1fr !important; }
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, padding: '16px 5%',
        background: scrollY > 50 ? 'rgba(10,10,15,0.95)' : 'transparent',
        backdropFilter: scrollY > 50 ? 'blur(20px)' : 'none',
        borderBottom: scrollY > 50 ? '1px solid rgba(255,255,255,0.06)' : 'none',
        transition: 'all 0.3s ease',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>⚡</div>
          <span style={{ fontSize: '1.3rem', fontWeight: 800, letterSpacing: '0.02em' }}>Prep<span style={{ color: '#6366f1' }}>Forge</span></span>
        </div>
        <div className="desktop-nav" style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
          <span className="nav-link" onClick={() => scrollToSection('features')}>Features</span>
          <span className="nav-link" onClick={() => scrollToSection('company-tracks')}>Company Tracks</span>
          <span className="nav-link" onClick={() => scrollToSection('contests')}>Contests</span>
          <span className="nav-link" onClick={() => navigate('/leaderboard')}>Leaderboard</span>
          <span className="nav-link" onClick={() => scrollToSection('about')}>About</span>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button className="lp-btn-secondary" style={{ padding: '10px 22px', fontSize: '0.9rem' }} onClick={() => navigate('/login')}>Login</button>
          <button className="lp-btn-primary" style={{ padding: '10px 22px', fontSize: '0.9rem' }} onClick={() => navigate('/register')}>Get Started</button>
        </div>
      </nav>

      {/* ── HERO SECTION ── */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '120px 5% 60px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '20%', left: '10%', width: 500, height: 500, background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)', borderRadius: '50%', animation: 'pulse-glow 4s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', bottom: '20%', right: '10%', width: 400, height: 400, background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)', borderRadius: '50%', animation: 'pulse-glow 5s ease-in-out infinite 1s' }} />

        <div className="fade-in-up" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.3)', padding: '8px 20px', borderRadius: '30px', marginBottom: '32px', fontSize: '0.9rem', color: '#a5b4fc' }}>
          🚀 Trusted by Students Preparing for Top Companies
        </div>

        <h1 className="fade-in-up hero-heading" style={{ fontSize: '3.8rem', fontWeight: 900, textAlign: 'center', lineHeight: 1.15, maxWidth: '900px', marginBottom: '24px', animationDelay: '0.1s' }}>
          Master Coding, Aptitude,<br />and Interviews in{' '}
          <span className="gradient-text">One Platform</span>
        </h1>

        <p className="fade-in-up" style={{ fontSize: '1.15rem', color: '#94a3b8', textAlign: 'center', maxWidth: '700px', lineHeight: 1.7, marginBottom: '40px', animationDelay: '0.2s' }}>
          Prepare for <strong style={{ color: '#e2e8f0' }}>TCS, Infosys, Accenture, Target, Cognizant</strong>, and Product Companies through coding challenges, aptitude tests, live contests, AI-powered interview practice, and real-time progress tracking.
        </p>

        <div className="fade-in-up" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '60px', animationDelay: '0.3s' }}>
          <button className="lp-btn-primary" style={{ padding: '16px 40px', fontSize: '1.05rem' }} onClick={() => navigate(user ? '/dashboard' : '/register')}>
            🚀 Start Preparing
          </button>
          <button className="lp-btn-secondary" style={{ padding: '16px 40px', fontSize: '1.05rem' }} onClick={() => scrollToSection('features')}>
            Explore Features →
          </button>
        </div>
      </section>

      {/* ── IMPROVEMENT 2: TOP COMPANIES BANNER ── */}
      <section style={{ padding: '40px 5% 60px', textAlign: 'center' }}>
        <p style={{ color: '#475569', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '28px' }}>
          Trusted for Preparation of
        </p>
        <div style={{ overflow: 'hidden', maxWidth: '800px', margin: '0 auto', maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)' }}>
          <div style={{ display: 'flex', gap: '48px', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
            {trustedCompanies.map((company, i) => (
              <div key={i} style={{
                padding: '12px 28px', borderRadius: '12px',
                background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
                color: '#64748b', fontWeight: 700, fontSize: '1.05rem', letterSpacing: '0.03em',
                transition: 'all 0.3s',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = '#e2e8f0'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.3)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = '#64748b'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; }}
              >{company}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ── IMPROVEMENT 1: DASHBOARD PREVIEW ── */}
      <section style={{ padding: '60px 5% 100px' }}>
        <h2 className="section-title">See Your <span className="gradient-text">Dashboard</span> in Action</h2>
        <p className="section-sub">Everything you need at a glance — progress, rank, streaks, and upcoming contests.</p>
        <div className="dashboard-preview glass-card" style={{ maxWidth: '1000px', margin: '0 auto', padding: '32px', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '24px' }}>
          {/* Left side: Progress Charts */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Progress header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>Overall Progress</div>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: '#e2e8f0' }}>78<span style={{ fontSize: '1rem', color: '#6366f1' }}>%</span></div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <div style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.75rem', color: '#10b981', fontWeight: 600 }}>↑ 12% this week</div>
              </div>
            </div>
            {/* Difficulty bars */}
            {[
              { label: 'Easy', solved: 50, total: 80, color: '#34d399', pct: '62%' },
              { label: 'Medium', solved: 20, total: 60, color: '#fbbf24', pct: '33%' },
              { label: 'Hard', solved: 10, total: 30, color: '#ef4444', pct: '33%' },
            ].map((d, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ color: d.color, fontSize: '0.85rem', fontWeight: 700 }}>{d.label}</span>
                  <span style={{ color: '#64748b', fontSize: '0.8rem' }}>{d.solved}/{d.total} solved</span>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '8px', height: '10px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', borderRadius: '8px', background: `linear-gradient(90deg, ${d.color}, ${d.color}aa)`, width: d.pct, transition: 'width 1.5s ease' }} />
                </div>
              </div>
            ))}
            {/* Weekly Activity */}
            <div style={{ display: 'flex', gap: '6px', alignItems: 'flex-end', marginTop: '8px' }}>
              {[30, 50, 45, 70, 60, 80, 55].map((h, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                  <div style={{ width: '100%', height: `${h}px`, borderRadius: '6px', background: `linear-gradient(180deg, rgba(99,102,241,0.6) 0%, rgba(99,102,241,0.15) 100%)`, transition: 'height 0.5s ease' }} />
                  <span style={{ fontSize: '0.6rem', color: '#475569' }}>{['M','T','W','T','F','S','S'][i]}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Right side: Rank & Stats */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: '16px', padding: '24px', textAlign: 'center' }}>
              <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', marginBottom: '8px' }}>Your Rank</div>
              <div style={{ fontSize: '3rem', fontWeight: 900, color: '#6366f1' }}>#15</div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '4px' }}>out of 500+ students</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.15)', borderRadius: '12px', padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem' }}>🔥</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#f59e0b' }}>12</div>
                <div style={{ fontSize: '0.7rem', color: '#64748b' }}>Day Streak</div>
              </div>
              <div style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)', borderRadius: '12px', padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem' }}>🏆</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#10b981' }}>80</div>
                <div style={{ fontSize: '0.7rem', color: '#64748b' }}>Problems</div>
              </div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '16px' }}>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, marginBottom: '10px' }}>Upcoming Contest</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#e2e8f0' }}>Weekly Challenge #13</div>
                  <div style={{ fontSize: '0.75rem', color: '#f59e0b', marginTop: '2px' }}>Starts in 2h 30m</div>
                </div>
                <div style={{ background: 'rgba(99,102,241,0.2)', color: '#a5b4fc', padding: '6px 14px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 700 }}>Join</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── IMPROVEMENT 3: REAL FEATURE NUMBERS (Stats) ── */}
      <section style={{ padding: '40px 5% 80px' }}>
        <div ref={statsRef} className="hero-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '24px', maxWidth: '900px', margin: '0 auto' }}>
          {[
            { value: codingProblems, suffix: '+', label: 'Coding Problems', icon: '💻' },
            { value: mcqTests, suffix: '+', label: 'MCQ Tests', icon: '📝' },
            { value: weeklyContests, suffix: '+', label: 'Weekly Contests', icon: '⚡' },
            { value: companyTracks, suffix: '+', label: 'Company Tracks', icon: '🎯' },
          ].map((stat, i) => (
            <div key={i} className="glass-card" style={{ padding: '28px 20px', textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{stat.icon}</div>
              <div style={{ fontSize: '2.2rem', fontWeight: 900, color: '#6366f1', lineHeight: 1 }}>
                {stat.value.toLocaleString()}{stat.suffix}
              </div>
              <div style={{ color: '#64748b', fontSize: '0.85rem', marginTop: '6px', fontWeight: 500 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES SECTION ── */}
      <section id="features" style={{ padding: '100px 5%', background: 'rgba(255,255,255,0.01)' }}>
        <h2 className="section-title">Everything You Need for <span className="gradient-text">Placement Success</span></h2>
        <p className="section-sub">One unified platform replacing LeetCode, IndiaBix, and multiple prep resources.</p>
        <div className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', maxWidth: '1100px', margin: '0 auto' }}>
          {features.map((f, i) => (
            <div key={i} className="glass-card" style={{ padding: '32px 28px' }}>
              <div style={{ width: 56, height: 56, borderRadius: 16, background: `${f.color}20`, border: `1px solid ${f.color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', marginBottom: '20px' }}>{f.icon}</div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '10px', color: '#f1f5f9' }}>{f.title}</h3>
              <p style={{ color: '#64748b', lineHeight: 1.6, fontSize: '0.92rem' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── COMPANY TRACKS SECTION ── */}
      <section id="company-tracks" style={{ padding: '100px 5%' }}>
        <h2 className="section-title">Prepare <span className="gradient-text">Company-Wise</span></h2>
        <p className="section-sub">Follow structured learning paths tailored for top recruiters.</p>
        <div className="company-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '20px', maxWidth: '1100px', margin: '0 auto' }}>
          {companies.map((c, i) => (
            <div key={i} className="glass-card" style={{ padding: '32px 24px', background: c.bg, borderColor: c.border, cursor: 'pointer' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>{c.logo}</div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: c.color, marginBottom: '8px' }}>{c.name}</h3>
              <p style={{ color: '#64748b', fontSize: '0.8rem', marginBottom: '20px', fontWeight: 500 }}>Preparation Track</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {c.tags.map((tag, j) => (
                  <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: '#94a3b8' }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: c.color, flexShrink: 0 }} />
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── IMPROVEMENT 6: ANIMATED LEADERBOARD ── */}
      <section style={{ padding: '100px 5%', background: 'rgba(99,102,241,0.03)' }}>
        <h2 className="section-title">🏆 Top <span className="gradient-text">Performers</span></h2>
        <p className="section-sub">Compete, rank up, and showcase your skills to recruiters.</p>
        <div ref={lbRef} style={{ maxWidth: '700px', margin: '0 auto 40px' }}>
          {/* Table Header */}
          <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr 80px 80px 100px', padding: '12px 24px', color: '#475569', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <span>Rank</span><span>Student</span><span style={{ textAlign: 'center' }}>Solved</span><span style={{ textAlign: 'center' }}>Streak</span><span style={{ textAlign: 'right' }}>Score</span>
          </div>
          {/* Rows */}
          {leaderboard.map((user, i) => (
            <div key={i}
              className={lbVisible ? 'lb-row-animated' : ''}
              style={{
                display: 'grid', gridTemplateColumns: '60px 1fr 80px 80px 100px',
                padding: '16px 24px', alignItems: 'center',
                borderBottom: '1px solid rgba(255,255,255,0.03)',
                background: i === 0 ? 'rgba(245,158,11,0.05)' : 'transparent',
                animationDelay: `${i * 0.15}s`,
                borderRadius: i === 0 ? '12px' : '0',
              }}
            >
              <div style={{ fontSize: i < 3 ? '1.4rem' : '0.9rem', fontWeight: 800, color: i === 0 ? '#f59e0b' : i === 1 ? '#9ca3af' : i === 2 ? '#cd7c2f' : '#475569' }}>
                {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: `hsl(${i * 70 + 200}, 55%, 45%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.85rem', color: 'white', flexShrink: 0 }}>
                  {user.name?.[0]?.toUpperCase() || '?'}
                </div>
                <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{user.name}</span>
              </div>
              <div style={{ textAlign: 'center', color: '#94a3b8', fontWeight: 600, fontSize: '0.9rem' }}>{user.totalSolved || user.solved || 0}</div>
              <div style={{ textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                <span style={{ fontSize: '0.85rem' }}>🔥</span>
                <span style={{ color: user.streak > 30 ? '#f59e0b' : '#64748b', fontWeight: 700, fontSize: '0.85rem' }}>{user.streak || 0}d</span>
              </div>
              <div style={{ textAlign: 'right', fontWeight: 800, fontSize: '1.05rem', color: i === 0 ? '#f59e0b' : '#e2e8f0' }}>
                {(user.score || 0).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center' }}>
          <button className="lp-btn-primary" onClick={() => navigate('/leaderboard')}>View Full Leaderboard 🚀</button>
        </div>
      </section>

      {/* ── CONTEST SECTION ── */}
      <section id="contests" style={{ padding: '100px 5%' }}>
        <div className="split-section" style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-block', background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)', padding: '6px 16px', borderRadius: 20, fontSize: '0.8rem', color: '#f59e0b', fontWeight: 600, marginBottom: '20px' }}>⚡ WEEKLY CONTESTS</div>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1.2, marginBottom: '16px' }}>Weekly Coding <span className="gradient-text">Challenges</span></h2>
            <p style={{ color: '#64748b', lineHeight: 1.7, marginBottom: '32px' }}>Participate in scheduled contests, solve real interview-style questions, and climb the rankings.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '36px' }}>
              {['⏱️  Live Timer with real-time updates', '📊  Real-Time Leaderboard', '🎯  Multiple Difficulty Levels', '🏅  Certificates for Winners'].map((item, i) => (
                <div key={i} style={{ color: '#94a3b8', fontSize: '0.95rem', fontWeight: 500 }}>{item}</div>
              ))}
            </div>
            <button className="lp-btn-primary" onClick={() => navigate(user ? '/contests' : '/login?redirect=/contests')}>View Upcoming Contests →</button>
          </div>
          <div className="glass-card" style={{ padding: '40px', background: 'rgba(245,158,11,0.05)', borderColor: 'rgba(245,158,11,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <span style={{ color: '#f59e0b', fontWeight: 700, fontSize: '0.9rem' }}>🔴 LIVE</span>
              <span style={{ color: '#64748b', fontSize: '0.85rem' }}>Weekly Challenge #12</span>
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '8px' }}>Two Sum Variant</h3>
            <div style={{ display: 'inline-block', background: 'rgba(16,185,129,0.1)', color: '#10b981', padding: '4px 12px', borderRadius: 20, fontSize: '0.75rem', fontWeight: 600, marginBottom: '24px' }}>EASY</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {[['⏱️ Time Left', '02:14:33'], ['👥 Participants', '247'], ['✅ Solved', '89'], ['🎯 Your Rank', '#34']].map(([label, val], i) => (
                <div key={i} style={{ background: 'rgba(0,0,0,0.2)', borderRadius: 10, padding: '14px' }}>
                  <div style={{ color: '#64748b', fontSize: '0.75rem', marginBottom: '4px' }}>{label}</div>
                  <div style={{ fontWeight: 800, fontSize: '1.1rem', color: i === 0 ? '#f59e0b' : '#e2e8f0' }}>{val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── AI INTERVIEW SECTION ── */}
      <section style={{ padding: '100px 5%', background: 'rgba(6,182,212,0.02)' }}>
        <div className="split-section" style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
          <div className="glass-card" style={{ padding: '32px', borderColor: 'rgba(6,182,212,0.2)', background: 'rgba(6,182,212,0.04)', order: 1 }}>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', alignItems: 'center' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' }}>🤖</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>AI Interviewer</div>
                <div style={{ color: '#10b981', fontSize: '0.75rem' }}>● Online</div>
              </div>
            </div>
            {[
              { role: 'AI', msg: 'Tell me about yourself and your technical background.' },
              { role: 'You', msg: 'I am a final-year student skilled in Java, Spring Boot, and React...' },
              { role: 'AI', msg: '✅ Good! Now explain the difference between HashMap and TreeMap in Java.' },
            ].map((m, i) => (
              <div key={i} style={{ marginBottom: '12px', textAlign: m.role === 'You' ? 'right' : 'left' }}>
                <div style={{ display: 'inline-block', background: m.role === 'AI' ? 'rgba(99,102,241,0.15)' : 'rgba(16,185,129,0.15)', border: `1px solid ${m.role === 'AI' ? 'rgba(99,102,241,0.3)' : 'rgba(16,185,129,0.3)'}`, borderRadius: 12, padding: '10px 14px', maxWidth: '85%', fontSize: '0.85rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                  {m.msg}
                </div>
              </div>
            ))}
            <div style={{ marginTop: '16px', display: 'flex', gap: '8px' }}>
              <input readOnly placeholder="Type your answer..." style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, padding: '10px 14px', color: '#94a3b8', fontSize: '0.85rem' }} />
              <button style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', border: 'none', borderRadius: 10, padding: '10px 16px', color: 'white', cursor: 'pointer', fontWeight: 700 }}>Send</button>
            </div>
          </div>
          <div style={{ order: 2 }}>
            <div style={{ display: 'inline-block', background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.3)', padding: '6px 16px', borderRadius: 20, fontSize: '0.8rem', color: '#06b6d4', fontWeight: 600, marginBottom: '20px' }}>🤖 AI POWERED</div>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1.2, marginBottom: '16px' }}>Practice Interviews <span className="gradient-text">Anytime</span></h2>
            <p style={{ color: '#64748b', lineHeight: 1.7, marginBottom: '32px' }}>Experience realistic HR and technical interviews powered by AI. Get instant feedback on your answers.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '36px' }}>
              {['🧠  Technical & DSA Questions', '💬  Behavioral Questions', '⚡  Instant AI Feedback', '📈  Performance Reports'].map((item, i) => (
                <div key={i} style={{ color: '#94a3b8', fontSize: '0.95rem', fontWeight: 500 }}>{item}</div>
              ))}
            </div>
            <button className="lp-btn-primary" onClick={() => navigate(user ? '/ai-interview' : '/login?redirect=/ai-interview')}>Start Mock Interview 🤖</button>
          </div>
        </div>
      </section>

      {/* ── IMPROVEMENT 5: PROJECT ARCHITECTURE SECTION ── */}
      <section style={{ padding: '100px 5%' }}>
        <h2 className="section-title">Built Using <span className="gradient-text">Modern Tech</span></h2>
        <p className="section-sub">A professional full-stack architecture designed for scalability and performance.</p>
        <div className="tech-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '16px', maxWidth: '900px', margin: '0 auto' }}>
          {techStack.map((tech, i) => (
            <div key={i} className="glass-card" style={{ padding: '28px 16px', textAlign: 'center', cursor: 'default' }}>
              <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{tech.icon}</div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#e2e8f0', marginBottom: '4px' }}>{tech.name}</div>
              <div style={{ color: '#475569', fontSize: '0.7rem', fontWeight: 500 }}>{tech.desc}</div>
            </div>
          ))}
        </div>
        {/* Architecture flow */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', marginTop: '40px', flexWrap: 'wrap' }}>
          {[
            { label: 'React Frontend', color: '#61dafb' },
            { label: '→', color: '#475569' },
            { label: 'REST APIs', color: '#8b5cf6' },
            { label: '→', color: '#475569' },
            { label: 'Spring Boot', color: '#6db33f' },
            { label: '→', color: '#475569' },
            { label: 'MySQL Database', color: '#4479a1' },
          ].map((item, i) => (
            item.label === '→' ? (
              <span key={i} style={{ color: '#334155', fontSize: '1.2rem', fontWeight: 300 }}>→</span>
            ) : (
              <div key={i} style={{ background: `${item.color}15`, border: `1px solid ${item.color}40`, padding: '10px 20px', borderRadius: '10px', color: item.color, fontWeight: 700, fontSize: '0.85rem' }}>
                {item.label}
              </div>
            )
          ))}
        </div>
      </section>

      {/* ── IMPROVEMENT 4: TESTIMONIALS (Generic) ── */}
      <section style={{ padding: '100px 5%', background: 'rgba(255,255,255,0.01)' }}>
        <h2 className="section-title">What <span className="gradient-text">Students Say</span></h2>
        <p className="section-sub">Feedback from students who used the platform for placement prep.</p>
        <div className="testimonials-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '24px', maxWidth: '1100px', margin: '0 auto' }}>
          {testimonials.map((t, i) => (
            <div key={i} className="glass-card" style={{ padding: '32px' }}>
              <div style={{ color: '#f59e0b', fontSize: '1.5rem', marginBottom: '16px' }}>★★★★★</div>
              <p style={{ color: '#94a3b8', lineHeight: 1.7, marginBottom: '24px', fontSize: '0.95rem', fontStyle: 'italic' }}>{t.text}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: `hsl(${i * 120 + 240}, 50%, 45%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.1rem', color: 'white' }}>{t.avatar}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{t.name}</div>
                  <div style={{ color: '#64748b', fontSize: '0.8rem' }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA SECTION ── */}
      <section style={{ padding: '100px 5%', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(99,102,241,0.12) 0%, transparent 70%)' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '20px' }}>
            Ready to Crack Your <span className="gradient-text">Dream Job?</span>
          </h2>
          <p style={{ color: '#64748b', fontSize: '1.1rem', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
            Join thousands of students improving their coding, aptitude, and interview skills every day.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="lp-btn-primary" style={{ padding: '18px 48px', fontSize: '1.1rem' }} onClick={() => navigate(user ? '/dashboard' : '/register')}>Get Started Free 🚀</button>
            <button className="lp-btn-secondary" style={{ padding: '18px 48px', fontSize: '1.1rem' }} onClick={() => navigate('/login')}>Login →</button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer id="about" style={{ padding: '60px 5% 40px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '60px', marginBottom: '48px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>⚡</div>
                <span style={{ fontSize: '1.3rem', fontWeight: 800 }}>Prep<span style={{ color: '#6366f1' }}>Forge</span></span>
              </div>
              <p style={{ color: '#475569', lineHeight: 1.7, marginBottom: '24px', maxWidth: '280px', fontSize: '0.9rem' }}>The all-in-one placement preparation platform for students aiming at top companies.</p>
              {/* Tech Stack Badge */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)', padding: '10px 16px', borderRadius: 12, fontSize: '0.8rem' }}>
                <span>☕</span><span style={{ color: '#94a3b8', fontWeight: 600 }}>Java Spring Boot</span>
                <span style={{ color: '#475569' }}>·</span>
                <span>⚛️</span><span style={{ color: '#94a3b8', fontWeight: 600 }}>React</span>
                <span style={{ color: '#475569' }}>·</span>
                <span>🐬</span><span style={{ color: '#94a3b8', fontWeight: 600 }}>MySQL</span>
              </div>
            </div>
            <div>
              <h4 style={{ fontWeight: 700, marginBottom: '20px', color: '#e2e8f0' }}>Platform</h4>
              {['Features', 'Contests', 'Leaderboard', 'Company Tracks', 'Contact'].map(link => (
                <div key={link} style={{ color: '#475569', marginBottom: '10px', fontSize: '0.9rem', cursor: 'pointer', transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#94a3b8')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#475569')}>{link}</div>
              ))}
            </div>
            <div>
              <h4 style={{ fontWeight: 700, marginBottom: '20px', color: '#e2e8f0' }}>Connect</h4>
              {[['GitHub', '🐙'], ['LinkedIn', '💼']].map(([name, icon]) => (
                <div key={name} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#475569', marginBottom: '10px', fontSize: '0.9rem', cursor: 'pointer' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#94a3b8')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#475569')}>
                  <span>{icon}</span>{name}
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <span style={{ color: '#334155', fontSize: '0.85rem' }}>© 2026 PrepForge. All Rights Reserved.</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#334155', fontSize: '0.8rem' }}>
              <span>Built with</span>
              <span style={{ color: '#6366f1' }}>♥</span>
              <span>for placement aspirants</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
