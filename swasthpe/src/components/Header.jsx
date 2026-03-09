import { useState } from 'react';

const NotificationIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
  </svg>
);

export default function Header({ activeScreen, user, onNotif, theme, onThemeToggle }) {
  const [hasNotif] = useState(true);

  const greetings = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'var(--header-bg)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--border)',
      height: 'var(--header-height)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 16px',
      gap: 12,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
        <div style={{
          width: 40, height: 40,
          borderRadius: '50%',
          background: 'var(--primary-gradient)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 16, fontWeight: 700, color: 'white',
          flexShrink: 0,
        }}>
          {user?.name?.[0] ?? 'R'}
        </div>
        <div>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.2 }}>{greetings()}</p>
          <p style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.3 }}>{user?.name ?? 'Rahul Kumar'}</p>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {onThemeToggle && (
          <button onClick={onThemeToggle} title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'} style={{
            width: 38, height: 38, borderRadius: '50%',
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', fontSize: 17, transition: 'all 0.3s ease',
          }}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        )}
        <div onClick={onNotif} style={{
          width: 40, height: 40,
          borderRadius: '50%',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--text-secondary)',
          position: 'relative',
          cursor: 'pointer',
          transition: 'all var(--duration-fast) var(--transition)',
        }}>
          <NotificationIcon />
          {hasNotif && (
            <span style={{
              position: 'absolute', top: 8, right: 8,
              width: 8, height: 8,
              background: 'var(--primary)',
              borderRadius: '50%',
              border: '1.5px solid var(--bg-main)',
              animation: 'pulse-glow 2s infinite',
            }} />
          )}
        </div>
      </div>
    </header>
  );
}
