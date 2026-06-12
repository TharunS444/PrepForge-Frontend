import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

interface TimerProps {
  durationMinutes: number;
  onExpire: () => void;
}

export const Timer: React.FC<TimerProps> = ({ durationMinutes, onExpire }) => {
  const [secondsLeft, setSecondsLeft] = useState(durationMinutes * 60);

  useEffect(() => {
    setSecondsLeft(durationMinutes * 60);
  }, [durationMinutes]);

  useEffect(() => {
    if (secondsLeft <= 0) {
      onExpire();
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft, onExpire]);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isLowTime = secondsLeft < 60;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        background: isLowTime ? 'rgba(239, 68, 68, 0.15)' : 'rgba(255, 255, 255, 0.03)',
        border: `1px solid ${isLowTime ? 'rgba(239, 68, 68, 0.4)' : 'var(--border-color)'}`,
        padding: '8px 16px',
        borderRadius: '20px',
        color: isLowTime ? '#ef4444' : 'var(--text-main)',
        fontSize: '1rem',
        fontWeight: 700,
        boxShadow: isLowTime ? '0 0 12px rgba(239, 68, 68, 0.2)' : 'none',
        transition: 'all 0.3s ease',
        animation: isLowTime ? 'pulse 1s infinite alternate' : 'none'
      }}
    >
      <Clock size={16} color={isLowTime ? '#ef4444' : 'var(--secondary)'} />
      <span style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>
        {formatTime(secondsLeft)}
      </span>

      <style>{`
        @keyframes pulse {
          from { transform: scale(1); }
          to { transform: scale(1.03); }
        }
      `}</style>
    </div>
  );
};
