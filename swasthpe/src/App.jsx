import { useState, useEffect } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import SideNav from './components/SideNav';
import HomeScreen from './components/HomeScreen';
import DoctorConsultation from './components/DoctorConsultation';
import EmergencySOS from './components/EmergencySOS';
import HealthValueVault from './components/HealthValueVault';
import DigitalHealthCard from './components/DigitalHealthCard';
import TokenWallet from './components/TokenWallet';
import AdminPanel from './components/AdminPanel';
import InsuranceDashboard from './components/InsuranceDashboard';
import SwasthScore from './components/SwasthScore';
import FamilyVault from './components/FamilyVault';
import ClaimAssistant from './components/ClaimAssistant';
import LogoShowcase from './components/SwasthPeLogo';
import AIAssistant from './components/AIAssistant';
import PharmacyScreen from './components/PharmacyScreen';
import HealthRewards from './components/HealthRewards';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import './index.css';

const user = { name: 'Rahul Kumar', score: 78, tokens: 12480 };

const NOTIFS = [
  { id: 1, cat: 'rewards',  icon: '🪙', title: '+120 SPT Earned',           desc: 'Daily step goal completed',        time: '10m', read: false },
  { id: 2, cat: 'health',   icon: '❤️', title: 'Heart Rate Alert',           desc: 'Resting HR elevated: 82 bpm',      time: '1h',  read: false },
  { id: 3, cat: 'payments', icon: '💰', title: 'Premium Due in 7 Days',      desc: '₹2,800 · Auto-pay ON',             time: '2h',  read: true  },
  { id: 4, cat: 'growth',   icon: '📈', title: 'Coverage grew by ₹4,200',    desc: 'Health multiplier applied',        time: '5h',  read: true  },
  { id: 5, cat: 'emergency',icon: '🚨', title: 'New hospital added nearby',  desc: 'Apollo Spectra — 2.1 km away',     time: '1d',  read: true  },
  { id: 6, cat: 'rewards',  icon: '🏆', title: '11-month zero claim streak', desc: '1 month left to unlock full bonus',time: '2d',  read: true  },
];

function NotificationCenter({ onClose }) {
  const [filter, setFilter] = useState('all');
  const cats = ['all', 'rewards', 'health', 'payments', 'growth', 'emergency'];
  const catColors = { rewards: 'var(--amber)', health: '#FF4D6D', payments: 'var(--green)', growth: 'var(--primary)', emergency: 'var(--critical)' };
  const filtered = filter === 'all' ? NOTIFS : NOTIFS.filter(n => n.cat === filter);

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 500,
      background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'flex-start', justifyContent: 'flex-end',
      padding: '70px 12px 12px',
    }} onClick={onClose}>
      <div style={{
        width: 340, maxHeight: 'calc(100dvh - 90px)',
        background: 'rgba(21,21,21,0.98)',
        border: '1px solid var(--border)',
        borderRadius: 20, display: 'flex', flexDirection: 'column',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
        animation: 'slide-up 0.25s ease',
        overflow: 'hidden',
      }} onClick={e => e.stopPropagation()}>
        <div style={{
          padding: '14px 16px', borderBottom: '1px solid var(--border)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div>
            <p style={{ fontSize: 15, fontWeight: 800 }}>Notifications</p>
            <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>
              {NOTIFS.filter(n => !n.read).length} unread
            </p>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: 20, cursor: 'pointer' }}>×</button>
        </div>

        <div style={{
          display: 'flex', gap: 6, padding: '10px 12px',
          overflowX: 'auto', scrollbarWidth: 'none',
          borderBottom: '1px solid var(--border)',
        }}>
          {cats.map(c => (
            <button key={c} onClick={() => setFilter(c)} style={{
              flexShrink: 0, padding: '4px 10px', borderRadius: 'var(--radius-full)',
              background: filter === c ? 'var(--primary-gradient)' : 'var(--bg-card)',
              border: `1px solid ${filter === c ? 'transparent' : 'var(--border)'}`,
              color: filter === c ? 'white' : 'var(--text-muted)',
              fontSize: 10, fontWeight: 600, cursor: 'pointer',
              textTransform: 'capitalize',
            }}>{c}</button>
          ))}
        </div>

        <div style={{ overflowY: 'auto', flex: 1, scrollbarWidth: 'none' }}>
          {filtered.map((n, i) => (
            <div key={n.id} style={{
              display: 'flex', gap: 10, padding: '12px 16px',
              borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none',
              background: n.read ? 'transparent' : 'rgba(225,6,0,0.04)',
              transition: 'background 0.2s ease',
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                background: `${catColors[n.cat] || 'var(--primary)'}18`,
                border: `1px solid ${catColors[n.cat] || 'var(--primary)'}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16,
              }}>{n.icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <p style={{ fontSize: 12, fontWeight: n.read ? 500 : 700, lineHeight: 1.3 }}>{n.title}</p>
                  <span style={{ fontSize: 9, color: 'var(--text-muted)', flexShrink: 0, marginLeft: 6 }}>{n.time}</span>
                </div>
                <p style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 1 }}>{n.desc}</p>
                {!n.read && (
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--primary)', marginTop: 4 }}/>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BiometricSplash({ onDone }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 600);
    const t2 = setTimeout(() => setPhase(2), 1600);
    const t3 = setTimeout(() => { setPhase(3); onDone(); }, 2400);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'var(--bg-main)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      gap: 24,
      opacity: phase === 3 ? 0 : 1,
      transition: 'opacity 0.4s ease',
      pointerEvents: phase === 3 ? 'none' : 'all',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12,
        animation: 'slide-up 0.5s ease',
      }}>
        <div style={{
          width: 52, height: 52,
          background: 'var(--primary-gradient)',
          borderRadius: 16,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 28, fontWeight: 900, color: 'white',
        }}>S</div>
        <div>
          <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: '-1px' }}>SwasthPe</div>
          <div style={{ fontSize: 11, color: 'var(--primary)', fontWeight: 600, letterSpacing: '2px' }}>HEALTH · FINTECH</div>
        </div>
      </div>

      <div style={{
        width: 80, height: 80, borderRadius: '50%',
        border: `2px solid ${phase >= 1 ? 'var(--primary)' : 'var(--border)'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all 0.4s ease',
        boxShadow: phase >= 1 ? 'var(--shadow-glow)' : 'none',
        animation: phase >= 1 ? 'pulse-glow 1.2s ease-in-out infinite' : 'none',
      }}>
        <span style={{ fontSize: 36 }}>{phase >= 2 ? '✅' : '🔐'}</span>
      </div>

      <div style={{ textAlign: 'center' }}>
        <p style={{ fontSize: 14, fontWeight: 600, color: phase >= 2 ? 'var(--green)' : 'var(--text-secondary)' }}>
          {phase === 0 ? 'Initializing secure vault...' : phase === 1 ? 'Authenticating biometrics...' : 'Access granted'}
        </p>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>Secured by Polygon · End-to-end encrypted</p>
      </div>

      <div style={{
        display: 'flex', gap: 6,
      }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{
            width: 8, height: 8, borderRadius: '50%',
            background: phase > i ? 'var(--primary)' : 'var(--border)',
            transition: 'background 0.3s ease',
          }} />
        ))}
      </div>
    </div>
  );
}

function ThemeToggle({ theme, onToggle }) {
  return (
    <button onClick={onToggle} title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'} style={{
      width: 38, height: 38, borderRadius: '50%',
      background: 'var(--bg-card)', border: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      cursor: 'pointer', fontSize: 17, transition: 'all 0.3s ease', flexShrink: 0,
    }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-active)'; e.currentTarget.style.background = 'var(--primary-glow)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--bg-card)'; }}
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  );
}

function DesktopLayout({ activeScreen, setActiveScreen, onNotif, theme, toggleTheme }) {
  return (
    <div style={{ display: 'flex', minHeight: '100dvh' }}>
      <SideNav active={activeScreen} onChange={setActiveScreen} theme={theme} onThemeToggle={toggleTheme} />
      <div style={{ flex: 1, marginLeft: 240, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div style={{
          position: 'sticky', top: 0, zIndex: 100,
          background: 'var(--header-bg)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border)',
          height: 'var(--header-height)',
          display: 'flex', alignItems: 'center',
          padding: '0 24px',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 38, height: 38, borderRadius: '50%',
              background: 'var(--primary-gradient)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 16, fontWeight: 700, color: 'white',
            }}>R</div>
            <div>
              <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>Welcome back</p>
              <p style={{ fontSize: 15, fontWeight: 700 }}>{user.name}</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <span className="badge badge-green">● Live</span>
            <div style={{
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius-full)', padding: '6px 14px',
              fontSize: 13, fontWeight: 600, color: 'var(--primary)',
            }}>
              🪙 12,480 SPT
            </div>
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <div onClick={onNotif} style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--text-secondary)', cursor: 'pointer',
              position: 'relative',
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
              <span style={{
                position: 'absolute', top: 8, right: 8,
                width: 7, height: 7, background: 'var(--primary)',
                borderRadius: '50%', border: '1.5px solid var(--bg-main)',
                animation: 'pulse-glow 2s infinite',
              }} />
            </div>
          </div>
        </div>
        <main style={{ flex: 1, overflow: 'auto' }}>
          <ScreenRenderer screen={activeScreen} onNavigate={setActiveScreen} />
        </main>
      </div>
    </div>
  );
}

function MobileLayout({ activeScreen, setActiveScreen, onNotif, theme, toggleTheme }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      {activeScreen !== 'sos' && (
        <Header activeScreen={activeScreen} user={user} onNotif={onNotif} theme={theme} onThemeToggle={toggleTheme} />
      )}
      <main style={{ flex: 1, overflow: 'auto' }}>
        <ScreenRenderer screen={activeScreen} onNavigate={setActiveScreen} />
      </main>
      <BottomNav active={activeScreen} onChange={setActiveScreen} />
    </div>
  );
}

function ScreenRenderer({ screen, onNavigate }) {
  const map = {
    home: <HomeScreen onNavigate={onNavigate} />,
    doctors: <DoctorConsultation />,
    sos: <EmergencySOS />,
    invest: <HealthValueVault />,
    healthcard: <DigitalHealthCard />,
    wallet: <TokenWallet />,
    admin: <AdminPanel />,
    pharmacy: <PharmacyScreen />,
    insurance: <InsuranceDashboard />,
    rewards: <HealthRewards />,
    swasthscore: <SwasthScore />,
    family: <FamilyVault />,
    claims: <ClaimAssistant />,
    logo: <LogoShowcase />,
  };
  return map[screen] ?? map['home'];
}

function PlaceholderScreen({ icon, title, desc }) {
  return (
    <div style={{
      padding: '80px 20px calc(var(--nav-height) + 80px)',
      textAlign: 'center',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', gap: 16,
    }}>
      <div style={{
        width: 80, height: 80, borderRadius: 'var(--radius-xl)',
        background: 'var(--primary-glow)',
        border: '1px solid var(--border-active)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 36, animation: 'float 3s ease-in-out infinite',
      }}>{icon}</div>
      <div>
        <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>{title}</h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 24 }}>{desc}</p>
        <span className="badge badge-amber">Coming Soon</span>
      </div>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('sp-theme') || 'dark');
  const [appState, setAppState] = useState('landing');
  const [splashDone, setSplashDone] = useState(false);
  const [activeScreen, setActiveScreen] = useState('home');
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);
  const [showNotifs, setShowNotifs] = useState(false);
  const healthScore = user.score;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('sp-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  useEffect(() => {
    const handler = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  const adaptiveStyle = healthScore >= 80
    ? { '--adaptive-accent': 'rgba(0,200,83,0.06)', '--adaptive-border': 'rgba(0,200,83,0.1)' }
    : healthScore >= 65
    ? {}
    : { '--adaptive-accent': 'rgba(255,179,0,0.06)', '--adaptive-border': 'rgba(255,179,0,0.1)' };

  if (appState === 'landing') {
    return (
      <LandingPage
        theme={theme}
        toggleTheme={toggleTheme}
        onGetStarted={() => setAppState('login')}
        onLogin={() => setAppState('login')}
      />
    );
  }

  if (appState === 'login') {
    return (
      <LoginPage
        theme={theme}
        toggleTheme={toggleTheme}
        onSuccess={() => setAppState('app')}
        onBack={() => setAppState('landing')}
      />
    );
  }

  return (
    <div style={adaptiveStyle}>
      {!splashDone && <BiometricSplash onDone={() => setSplashDone(true)} />}
      {isDesktop
        ? <DesktopLayout activeScreen={activeScreen} setActiveScreen={setActiveScreen} onNotif={() => setShowNotifs(true)} theme={theme} toggleTheme={toggleTheme} />
        : <MobileLayout activeScreen={activeScreen} setActiveScreen={setActiveScreen} onNotif={() => setShowNotifs(true)} theme={theme} toggleTheme={toggleTheme} />
      }
      {splashDone && <AIAssistant />}
      {showNotifs && <NotificationCenter onClose={() => setShowNotifs(false)} />}
    </div>
  );
}
