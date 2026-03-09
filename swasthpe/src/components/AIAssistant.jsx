import { useState, useRef, useEffect } from 'react';

const QUICK_REPLIES = [
  { label: '📋 My Policy', action: 'policy' },
  { label: '🚨 Emergency', action: 'emergency' },
  { label: '💰 Premium Due', action: 'premium' },
  { label: '🩺 Book Doctor', action: 'doctor' },
];

const BOT_RESPONSES = {
  policy: 'Your Swasth Gold Plan is active. Coverage: ₹25L. Next renewal: Dec 2026. Protection Multiplier: 1.18×. You are fully covered. ✅',
  emergency: 'In an emergency, tap the SOS button on the home screen or call 112. Your Air Ambulance cover is active under your Gold Plan.',
  premium: 'Your next premium of ₹2,800 is due on March 5, 2026. Auto-pay is ON via UPI. Reminder set 24hrs before. 🟢',
  doctor: 'I can book you with the nearest available doctor. Top match: Dr. Priya Sharma (Cardiologist) — available today at 4:30 PM. Confirm booking?',
  default: "I'm your SwasthPe AI Health Assistant. I can help with claims, policies, health suggestions, premium reminders, and emergency access. What do you need?",
};

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: "Hi Rahul! 👋 I'm your AI Health Assistant. How can I help you today?", time: 'now' },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [pulse, setPulse] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    const t = setInterval(() => setPulse(p => !p), 3000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const sendMessage = (text, action) => {
    const userMsg = text || input.trim();
    if (!userMsg) return;
    setMessages(prev => [...prev, { from: 'user', text: userMsg, time: 'now' }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(prev => [
        ...prev,
        { from: 'bot', text: BOT_RESPONSES[action] || BOT_RESPONSES.default, time: 'now' },
      ]);
    }, 900);
  };

  return (
    <>
      <div style={{
        position: 'fixed', bottom: 96, right: 18, zIndex: 400,
      }}>
        {open && (
          <div style={{
            width: 320, maxHeight: 440,
            background: 'rgba(21,21,21,0.97)',
            border: '1px solid rgba(225,6,0,0.35)',
            borderRadius: 20,
            display: 'flex', flexDirection: 'column',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 16px 48px rgba(0,0,0,0.6), 0 0 32px rgba(225,6,0,0.12)',
            animation: 'slide-up 0.28s cubic-bezier(0.4,0,0.2,1)',
            marginBottom: 12,
            overflow: 'hidden',
          }}>
            <div style={{
              padding: '12px 16px',
              background: 'linear-gradient(135deg, rgba(225,6,0,0.15) 0%, rgba(21,21,21,0.98) 100%)',
              borderBottom: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                background: 'var(--primary-gradient)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 15, flexShrink: 0,
                boxShadow: '0 0 12px rgba(225,6,0,0.5)',
              }}>🤖</div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13, fontWeight: 700 }}>SwasthAI Assistant</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', animation: 'pulse-glow 1.5s infinite' }}/>
                  <span style={{ fontSize: 9, color: 'var(--green)', fontWeight: 600 }}>ONLINE · Powered by AI</span>
                </div>
              </div>
              <button onClick={() => setOpen(false)} style={{
                background: 'none', border: 'none', color: 'var(--text-muted)',
                fontSize: 18, cursor: 'pointer', lineHeight: 1,
              }}>×</button>
            </div>

            <div style={{
              flex: 1, overflowY: 'auto', padding: '12px 14px',
              display: 'flex', flexDirection: 'column', gap: 10,
              maxHeight: 220, scrollbarWidth: 'none',
            }}>
              {messages.map((msg, i) => (
                <div key={i} style={{
                  display: 'flex',
                  justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start',
                }}>
                  <div style={{
                    maxWidth: '82%',
                    background: msg.from === 'user'
                      ? 'var(--primary-gradient)'
                      : 'rgba(255,255,255,0.06)',
                    borderRadius: msg.from === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                    padding: '9px 12px',
                    fontSize: 12, lineHeight: 1.5,
                    color: 'white',
                    border: msg.from === 'bot' ? '1px solid var(--border)' : 'none',
                    animation: 'fade-in 0.2s ease',
                  }}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div style={{ display: 'flex', gap: 4, padding: '4px 14px' }}>
                  {[0, 1, 2].map(i => (
                    <div key={i} style={{
                      width: 6, height: 6, borderRadius: '50%',
                      background: 'var(--primary)',
                      animation: `float 0.8s ${i * 0.18}s ease-in-out infinite`,
                    }}/>
                  ))}
                </div>
              )}
              <div ref={bottomRef}/>
            </div>

            <div style={{
              padding: '8px 12px', borderTop: '1px solid var(--border)',
              display: 'flex', gap: 6, overflowX: 'auto', scrollbarWidth: 'none',
            }}>
              {QUICK_REPLIES.map(q => (
                <button key={q.action} onClick={() => sendMessage(q.label, q.action)} style={{
                  flexShrink: 0, padding: '5px 10px', borderRadius: 'var(--radius-full)',
                  background: 'rgba(225,6,0,0.1)', border: '1px solid rgba(225,6,0,0.25)',
                  color: 'var(--primary)', fontSize: 10, fontWeight: 600, cursor: 'pointer',
                  transition: 'all 0.15s ease', whiteSpace: 'nowrap',
                }}>{q.label}</button>
              ))}
            </div>

            <div style={{
              padding: '8px 12px 12px',
              display: 'flex', gap: 8, alignItems: 'center',
            }}>
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
                placeholder="Ask anything about your health..."
                style={{
                  flex: 1, padding: '9px 12px', borderRadius: 'var(--radius-full)',
                  background: 'rgba(255,255,255,0.06)', border: '1px solid var(--border)',
                  color: 'white', fontSize: 12,
                }}
              />
              <button onClick={() => sendMessage()} style={{
                width: 34, height: 34, borderRadius: '50%',
                background: 'var(--primary-gradient)', border: 'none',
                color: 'white', fontSize: 14, cursor: 'pointer', flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>→</button>
            </div>
          </div>
        )}

        <button
          onClick={() => setOpen(o => !o)}
          style={{
            width: 52, height: 52, borderRadius: '50%',
            background: open ? 'rgba(21,21,21,0.95)' : 'var(--primary-gradient)',
            border: open ? '1px solid var(--primary)' : 'none',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 22, color: 'white',
            boxShadow: `0 0 ${pulse && !open ? '24px' : '12px'} rgba(225,6,0,${pulse && !open ? '0.6' : '0.3'})`,
            transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
            transform: open ? 'rotate(45deg)' : 'scale(1)',
          }}
        >
          {open ? '✕' : '🤖'}
        </button>
      </div>
    </>
  );
}
