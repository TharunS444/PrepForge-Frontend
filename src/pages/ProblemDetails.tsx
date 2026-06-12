import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { questionsAPI, submissionAPI } from '../services/api';
import { CodeEditor } from '../components/CodeEditor';
import { ArrowLeft, BookOpen, Layers, Terminal } from 'lucide-react';

interface ProblemDetailsProps {
  onSubmissionSuccess: () => void;
}

export const ProblemDetails: React.FC<ProblemDetailsProps> = ({ onSubmissionSuccess }) => {
  const { questionId } = useParams();
  const navigate = useNavigate();
  const [question, setQuestion] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        const res = await questionsAPI.getById(Number(questionId));
        setQuestion(res.data);
      } catch (err) {
        console.error('Error fetching question details', err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestion();
  }, [questionId]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div style={{ color: 'var(--primary)', fontWeight: 600 }}>Loading workspace...</div>
      </div>
    );
  }

  const handleBack = () => {
    navigate('/practice');
  };

  const handleSubmitCode = async (code: string, language: string) => {
    if (!question?.id) return;
    try {
      setSubmitStatus({ loading: true, status: null, score: null, message: null });
      const res = await submissionAPI.submit({
        questionId: question.id,
        code,
        language
      });
      setSubmitStatus({
        loading: false,
        status: res.data.status,
        score: res.data.score,
        message: `Submitted successfully!`
      });
      
      // If submission is ACCEPTED, trigger score update in parent state
      if (res.data.status === 'ACCEPTED') {
        onSubmissionSuccess();
      }
      
      return res.data;
    } catch (err: any) {
      console.error('Submission failed', err);
      setSubmitStatus({
        loading: false,
        status: 'COMPILE_ERROR',
        score: 0,
        message: err.response?.data?.message || 'Failed to submit code. Please try again.'
      });
    }
  };

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: 'calc(100vh - 120px)' }}>
      {/* Back button */}
      <div>
        <button
          onClick={handleBack}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '0.85rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'color 0.2s'
          }}
          className="back-btn-hover"
        >
          <ArrowLeft size={16} />
          Back to Problem List
        </button>
      </div>

      {/* Main Workspace Split Layout */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '4.5fr 5.5fr',
        gap: '20px',
        flex: 1,
        minHeight: 0 // required for flex container inner scrolls to work
      }} className="responsive-split">
        
        {/* Left Side: Description Panel */}
        <div className="glass-panel" style={{
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          overflowY: 'auto',
          background: 'rgba(18, 24, 38, 0.4)'
        }}>
          <div>
            <span className={`difficulty-badge ${question?.difficulty?.toLowerCase() || ''}`} style={{ marginBottom: '10px' }}>
              {question?.difficulty || 'Unknown'}
            </span>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>{question?.title}</h2>
            
            {question?.companyTags && (
              <div style={{ display: 'flex', gap: '6px', marginTop: '10px', flexWrap: 'wrap' }}>
                {question.companyTags.split(',').map((tag: string, i: number) => (
                  <span key={i} style={{
                    fontSize: '0.65rem',
                    background: 'rgba(99, 102, 241, 0.08)',
                    border: '1px solid rgba(99, 102, 241, 0.2)',
                    color: 'var(--primary)',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontWeight: 700
                  }}>
                    {tag.trim()}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }} />

          {/* Description Text */}
          <div style={{
            fontSize: '0.95rem',
            lineHeight: '1.7',
            color: 'var(--text-main)',
            whiteSpace: 'pre-line', // preserves newlines from DB
          }}>
            {question.description}
          </div>

          {/* Sample Input/Output cards */}
          {(question.sampleInput || question.sampleOutput) && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' }}>
              <h4 style={{ fontSize: '0.9rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Terminal size={14} color="var(--secondary)" />
                Sample Test Case
              </h4>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
                background: 'rgba(0,0,0,0.2)',
                padding: '16px',
                borderRadius: '8px',
                border: '1px solid var(--border-color)',
                fontFamily: 'monospace',
                fontSize: '0.85rem'
              }}>
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginBottom: '4px', fontWeight: 600 }}>Sample Input:</div>
                  <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{question.sampleInput}</pre>
                </div>
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginBottom: '4px', fontWeight: 600 }}>Expected Output:</div>
                  <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{question.sampleOutput}</pre>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Code Editor IDE Panel */}
        <div className="glass-panel" style={{
          padding: '20px',
          overflowY: 'auto',
          background: 'rgba(18, 24, 38, 0.2)'
        }}>
          <CodeEditor
            onSubmit={handleSubmitCode}
            sampleInput={question.sampleInput}
            sampleOutput={question.sampleOutput}
          />
        </div>

      </div>

      <style>{`
        .back-btn-hover:hover {
          color: var(--text-main) !important;
        }
        @media (max-width: 900px) {
          .responsive-split {
            grid-template-columns: 1fr !important;
            height: auto !important;
          }
        }
      `}</style>
    </div>
  );
};
