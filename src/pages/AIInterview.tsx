import React, { useState } from 'react';
import { aiAPI } from '../services/api';
import { Bot, Send, User, Mic } from 'lucide-react';

export const AIInterview: React.FC = () => {
  const [selectedRound, setSelectedRound] = useState<string | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support Speech Recognition. Please use Google Chrome or Microsoft Edge.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => setIsListening(true);
    
    recognition.onresult = (event: any) => {
      let currentTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        currentTranscript += event.results[i][0].transcript;
      }
      if (currentTranscript) {
        setInput(prev => prev ? prev + ' ' + currentTranscript : currentTranscript);
      }
    };
    
    recognition.onerror = (event: any) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
    };
    
    recognition.onend = () => setIsListening(false);

    recognition.start();
  };

  const startRound = async (round: string, defaultFirstQuestion: string) => {
    setSelectedRound(round);
    setLoading(true);
    try {
      const res = await aiAPI.generateQuestion(round);
      setMessages([{ role: 'ai', content: res.data.question }]);
    } catch (err) {
      setMessages([{ role: 'ai', content: defaultFirstQuestion }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      // Send the last AI question and user's response
      const lastAiQuestion = messages.slice().reverse().find(m => m.role === 'ai')?.content || '';
      
      const res = await aiAPI.analyzeInterview({
        question: lastAiQuestion,
        response: userMsg
      });

      setMessages(prev => [
        ...prev,
        { role: 'ai', content: res.data.feedback || 'Good answer.' }
      ]);

      const nextRes = await aiAPI.generateQuestion(selectedRound || 'General');
      setMessages(prev => [
        ...prev,
        { role: 'ai', content: 'Next question: ' + nextRes.data.question }
      ]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', content: 'I encountered an error analyzing that. Let\'s try another question.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', height: '80vh', gap: '20px' }}>
      
      <div>
        <h1 className="header-gradient" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '6px' }}>
          AI Mock Interview
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Practice technical interviews with our AI simulator. Receive instant feedback on your answers.
        </p>
      </div>

      {/* Main Content */}
      {!selectedRound ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
          <div className="glass-panel" style={{ padding: '24px', cursor: 'pointer', transition: 'all 0.2s' }} onClick={() => startRound('Technical', 'Hello! Let\'s begin your Technical Round. Can you explain the time and space complexity of QuickSort?')}>
            <div style={{ fontSize: '2rem', marginBottom: '12px' }}>🧠</div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '8px' }}>Technical Round</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>Data Structures, Algorithms, and System Design concepts.</p>
          </div>
          <div className="glass-panel" style={{ padding: '24px', cursor: 'pointer', transition: 'all 0.2s' }} onClick={() => startRound('HR', 'Welcome to the HR Round. Tell me about a time you had to deal with a difficult team member.')}>
            <div style={{ fontSize: '2rem', marginBottom: '12px' }}>💬</div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '8px' }}>HR Round</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>Behavioral questions, communication skills, and situational awareness.</p>
          </div>
          <div className="glass-panel" style={{ padding: '24px', cursor: 'pointer', transition: 'all 0.2s' }} onClick={() => startRound('Java', 'Welcome to the Java Technical Round. Could you explain how a HashMap works internally in Java?')}>
            <div style={{ fontSize: '2rem', marginBottom: '12px' }}>☕</div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '8px' }}>Java Round</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>Core Java, OOP principles, Collections Framework, and Spring Boot.</p>
          </div>
          <div className="glass-panel" style={{ padding: '24px', cursor: 'pointer', transition: 'all 0.2s' }} onClick={() => startRound('SQL', 'Let\'s start the SQL Round. What is the difference between a clustered and a non-clustered index?')}>
            <div style={{ fontSize: '2rem', marginBottom: '12px' }}>🗃️</div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '8px' }}>SQL Round</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>Database queries, normalization, joins, and indexing.</p>
          </div>
        </div>
      ) : (
        <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* Header showing current round */}
          <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.2)' }}>
            <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>{selectedRound} Round Interview in Progress</div>
            <button 
              onClick={() => setSelectedRound(null)}
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}
            >
              Change Round
            </button>
          </div>

          {/* Chat Area */}
          <div style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {messages.map((msg, idx) => (
              <div key={idx} style={{ 
                display: 'flex', 
                gap: '12px', 
                alignItems: 'flex-start',
                flexDirection: msg.role === 'user' ? 'row-reverse' : 'row'
              }}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '50%',
                  background: msg.role === 'user' ? 'rgba(99,102,241,0.2)' : 'rgba(16,185,129,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  color: msg.role === 'user' ? 'var(--primary)' : 'var(--accent-easy)'
                }}>
                  {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
                </div>
                
                <div style={{
                  background: msg.role === 'user' ? 'rgba(99,102,241,0.1)' : 'rgba(255,255,255,0.03)',
                  border: msg.role === 'user' ? '1px solid rgba(99,102,241,0.2)' : '1px solid var(--border-color)',
                  padding: '16px 20px',
                  borderRadius: '12px',
                  borderTopRightRadius: msg.role === 'user' ? '2px' : '12px',
                  borderTopLeftRadius: msg.role === 'ai' ? '2px' : '12px',
                  maxWidth: '75%',
                  fontSize: '0.9rem',
                  lineHeight: '1.5'
                }}>
                  {msg.content}
                </div>
              </div>
            ))}
            
            {loading && (
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(16,185,129,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-easy)' }}>
                  <Bot size={18} />
                </div>
                <div style={{ padding: '16px', color: 'var(--text-muted)', fontStyle: 'italic', fontSize: '0.9rem' }}>
                  AI is typing...
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div style={{ padding: '20px', borderTop: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)' }}>
            <form onSubmit={handleSend} style={{ display: 'flex', gap: '12px' }}>
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Type your answer here..."
                className="glass-input"
                style={{ flex: 1, padding: '12px 20px', fontSize: '0.95rem' }}
                disabled={loading}
              />
              <button 
                type="button" 
                onClick={startListening}
                className="glass-button secondary" 
                style={{ 
                  padding: '12px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  background: isListening ? 'rgba(239, 68, 68, 0.2)' : undefined,
                  borderColor: isListening ? 'rgba(239, 68, 68, 0.4)' : undefined,
                  color: isListening ? '#ef4444' : undefined
                }} 
                title="Use Microphone"
              >
                <Mic size={20} className={isListening ? "pulse-animation" : ""} />
              </button>
              <button type="submit" className="glass-button" disabled={loading || !input.trim()} style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Send size={18} /> Send
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
