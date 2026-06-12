import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { testAPI } from '../services/api';
import { Timer } from '../components/Timer';
import { ArrowLeft, CheckCircle2, ChevronLeft, ChevronRight, HelpCircle, Send } from 'lucide-react';

interface MCQTestActiveProps {
  onTestSubmitSuccess: () => void;
}

export const MCQTestActive: React.FC<MCQTestActiveProps> = ({ onTestSubmitSuccess }) => {
  const { testId } = useParams();
  const navigate = useNavigate();
  const [test, setTest] = useState<any>(null);
  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Test State
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selections, setSelections] = useState<Record<number, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [resultSummary, setResultSummary] = useState<any>(null);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const tRes = await testAPI.getById(Number(testId));
        setTest(tRes.data);

        const qRes = await testAPI.getQuestions(Number(testId));
        setQuestions(qRes.data);
      } catch (err) {
        console.error('Error loading test questions', err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, [testId]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div style={{ color: 'var(--primary)', fontWeight: 600 }}>Initializing test engine...</div>
      </div>
    );
  }

  const handleOptionSelect = (qId: number, option: string) => {
    setSelections((prev) => ({
      ...prev,
      [qId]: option
    }));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    if (!window.confirm('Are you sure you want to submit the test?')) {
      return;
    }
    submitTestAnswers();
  };

  const handleAutoSubmit = () => {
    alert('Time expired! Your test is being submitted automatically.');
    submitTestAnswers();
  };

  const submitTestAnswers = async () => {
    setSubmitting(true);
    try {
      const answersPayload = Object.keys(selections).map((qIdStr) => ({
        questionId: parseInt(qIdStr, 10),
        selectedOption: selections[parseInt(qIdStr, 10)]
      }));

      const res = await testAPI.submit(Number(testId), { answers: answersPayload });
      setResultSummary(res.data);
      onTestSubmitSuccess(); // update score in parent
    } catch (err) {
      console.error('Error submitting test answers', err);
      alert('Failed to submit test. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleFinish = () => {
    navigate('/mcq');
  };

  // RENDER TEST SUMMARY
  if (resultSummary) {
    const percentage = Math.round((resultSummary.score / resultSummary.totalMarks) * 100);
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '70vh' }} className="fade-in">
        <div className="glass-panel" style={{ maxWidth: '500px', width: '100%', padding: '40px', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{
              background: 'rgba(16, 185, 129, 0.1)',
              borderRadius: '50%',
              width: '72px',
              height: '72px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent-easy)'
            }}>
              <CheckCircle2 size={40} />
            </div>
          </div>

          <div>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Test Submitted Successfully!</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '6px' }}>{test.title}</p>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid var(--border-color)',
            borderRadius: '12px',
            padding: '24px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px'
          }}>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Total Correct</div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--secondary)' }}>
                {resultSummary.score} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ {resultSummary.totalMarks}</span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Percentage</div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: percentage >= 50 ? 'var(--accent-easy)' : 'var(--accent-hard)' }}>
                {percentage}%
              </div>
            </div>
          </div>

          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Practice points have been updated on your global profile.
          </p>

          <button className="glass-button" style={{ width: '100%' }} onClick={handleFinish}>
            Return to Tests List
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const isLastQuestion = currentIndex === totalQuestions - 1;

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Top Banner: Header, Timer */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'rgba(255,255,255,0.02)',
        padding: '16px 20px',
        borderRadius: '12px',
        border: '1px solid var(--border-color)'
      }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{test.title}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Question {currentIndex + 1} of {totalQuestions}
          </p>
        </div>

        <Timer durationMinutes={test.durationMinutes} onExpire={handleAutoSubmit} />
      </div>

      {/* Main Question Sheet */}
      {currentQuestion && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '20px'
        }}>
          {/* Question Text */}
          <div className="glass-panel" style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', gap: '10px' }}>
              <HelpCircle size={20} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div style={{ fontSize: '1.15rem', fontWeight: 600, lineHeight: '1.6' }}>
                {currentQuestion.questionText}
              </div>
            </div>

            <div style={{ borderBottom: '1px solid var(--border-color)', margin: '10px 0' }} />

            {/* Options List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['A', 'B', 'C', 'D'].map((optKey) => {
                const optText = currentQuestion[`option${optKey}`];
                const isSelected = selections[currentQuestion.id] === optKey;

                return (
                  <div
                    key={optKey}
                    onClick={() => handleOptionSelect(currentQuestion.id, optKey)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      padding: '16px 20px',
                      background: isSelected ? 'rgba(99, 102, 241, 0.08)' : 'rgba(255,255,255,0.01)',
                      border: `1px solid ${isSelected ? 'var(--primary)' : 'var(--border-color)'}`,
                      borderRadius: '8px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      boxShadow: isSelected ? '0 0 10px var(--primary-glow)' : 'none'
                    }}
                    className={isSelected ? '' : 'option-hover'}
                  >
                    <div style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      background: isSelected ? 'var(--primary)' : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${isSelected ? 'var(--primary)' : 'var(--border-color)'}`,
                      color: isSelected ? 'white' : 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: '0.85rem'
                    }}>
                      {optKey}
                    </div>
                    <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>{optText}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Footer Navigation Toolbar */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '10px'
      }}>
        {/* Previous */}
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="glass-button secondary"
          style={{
            padding: '10px 20px',
            fontSize: '0.85rem',
            opacity: currentIndex === 0 ? 0.4 : 1,
            cursor: currentIndex === 0 ? 'not-allowed' : 'pointer'
          }}
        >
          <ChevronLeft size={16} />
          Previous
        </button>

        {/* Question Bubbles Navigation */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {questions.map((q, idx) => {
            const isAnswered = !!selections[q.id];
            const isCurrent = idx === currentIndex;
            return (
              <div
                key={q.id}
                onClick={() => setCurrentIndex(idx)}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: isCurrent
                    ? 'var(--primary)'
                    : isAnswered
                    ? 'rgba(6, 182, 212, 0.15)'
                    : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${
                    isCurrent
                      ? 'var(--primary)'
                      : isAnswered
                      ? 'var(--secondary)'
                      : 'var(--border-color)'
                  }`,
                  color: isCurrent ? 'white' : isAnswered ? 'var(--secondary)' : 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              />
            );
          })}
        </div>

        {/* Next or Submit */}
        {isLastQuestion ? (
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="glass-button"
            style={{
              padding: '10px 20px',
              fontSize: '0.85rem',
              background: 'var(--accent-easy)',
              boxShadow: '0 4px 10px var(--accent-easy-glow)'
            }}
          >
            <Send size={14} />
            Submit Test
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="glass-button"
            style={{
              padding: '10px 20px',
              fontSize: '0.85rem'
            }}
          >
            Next
            <ChevronRight size={16} />
          </button>
        )}
      </div>

      <style>{`
        .option-hover:hover {
          background: rgba(255,255,255,0.03) !important;
          border-color: rgba(255,255,255,0.12) !important;
        }
      `}</style>
    </div>
  );
};
