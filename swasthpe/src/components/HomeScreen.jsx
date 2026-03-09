import { useState, useEffect, useRef, useCallback } from 'react';

const TIER_SYSTEM = [
  { name: 'Bronze',   min: 0,   color: '#CD7F32', icon: '🥉' },
  { name: 'Silver',   min: 30,  color: '#C0C0C0', icon: '🥈' },
  { name: 'Gold',     min: 60,  color: '#FFB300', icon: '🥇' },
  { name: 'Platinum', min: 75,  color: '#E5E4E2', icon: '💎' },
  { name: 'Diamond',  min: 90,  color: '#38BDF8', icon: '💠' },
];

function HealthRings({ steps = 8432, sleep = 7.2, heart = 68 }) {
  const [animate, setAnimate] = useState(false);
  const [glowing, setGlowing] = useState(null);
  useEffect(() => {
    setTimeout(() => setAnimate(true), 400);
  }, []);

  const rings = [
    { label: 'Steps',    value: steps / 10000, color: '#00C853', icon: '👟', unit: `${(steps/1000).toFixed(1)}k` },
    { label: 'Sleep',    value: sleep / 9,     color: '#a78bfa', icon: '😴', unit: `${sleep}h` },
    { label: 'Heart',    value: 1 - (heart - 50) / 60, color: '#FF4D6D', icon: '❤️', unit: `${heart}` },
  ];

  const size = 34, strokeW = 4;
  const r = (size - strokeW) / 2;
  const circ = 2 * Math.PI * r;

  return (
    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
      {rings.map((ring, i) => {
        const offset = circ * (1 - Math.min(ring.value, 1));
        const complete = ring.value >= 1;
        return (
          <div key={ring.label}
            onClick={() => setGlowing(glowing === i ? null : i)}
            style={{ position: 'relative', width: size, height: size, cursor: 'pointer' }}
          >
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
              <circle cx={size/2} cy={size/2} r={r}
                fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={strokeW}/>
              <circle cx={size/2} cy={size/2} r={r}
                fill="none" stroke={ring.color} strokeWidth={strokeW}
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={animate ? offset : circ}
                style={{
                  transition: `stroke-dashoffset 1.2s ${i * 0.18}s cubic-bezier(0.4,0,0.2,1)`,
                  filter: complete || glowing === i ? `drop-shadow(0 0 3px ${ring.color})` : 'none',
                }}
              />
            </svg>
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 10,
            }}>
              {complete ? '✓' : ring.icon}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TierBadge({ score = 78 }) {
  const tier = [...TIER_SYSTEM].reverse().find(t => score >= t.min) || TIER_SYSTEM[0];
  const next = TIER_SYSTEM[TIER_SYSTEM.indexOf(tier) + 1];
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      background: `${tier.color}18`,
      border: `1px solid ${tier.color}45`,
      borderRadius: 'var(--radius-full)',
      padding: '4px 10px 4px 6px',
    }}>
      <span style={{ fontSize: 14 }}>{tier.icon}</span>
      <div>
        <span style={{ fontSize: 11, fontWeight: 800, color: tier.color }}>{tier.name}</span>
        {next && <span style={{ fontSize: 9, color: 'var(--text-muted)', marginLeft: 4 }}>
          → {next.name} at {next.min}
        </span>}
      </div>
    </div>
  );
}

function DailyMissionCard() {
  const [progress, setProgress] = useState(0);
  const [claimed, setClaimed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const target = 5000;
  const current = 4280;

  useEffect(() => {
    const pct = Math.min((current / target) * 100, 100);
    setTimeout(() => setProgress(pct), 300);
  }, []);

  const claim = () => {
    if (current >= target && !claimed) {
      setClaimed(true);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    }
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, rgba(255,179,0,0.1) 0%, rgba(21,21,21,0.97) 100%)',
      border: '1px solid rgba(255,179,0,0.25)',
      borderRadius: 18, padding: '14px 16px',
      position: 'relative', overflow: 'hidden',
    }}>
      {showConfetti && (
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 28, animation: 'float 0.5s ease',
        }}>🎉</div>
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
            <span style={{ fontSize: 14 }}>🎯</span>
            <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--amber)' }}>DAILY MISSION</span>
          </div>
          <p style={{ fontSize: 14, fontWeight: 700 }}>Walk {target.toLocaleString('en-IN')} steps today</p>
        </div>
        <div style={{
          background: 'rgba(0,200,83,0.12)', border: '1px solid rgba(0,200,83,0.25)',
          borderRadius: 8, padding: '3px 9px', textAlign: 'center',
        }}>
          <p style={{ fontSize: 13, fontWeight: 900, color: 'var(--green)' }}>+20</p>
          <p style={{ fontSize: 8, color: 'var(--text-muted)', fontWeight: 600 }}>SPT</p>
        </div>
      </div>
      <div style={{ marginBottom: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
          <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
            {current.toLocaleString('en-IN')} / {target.toLocaleString('en-IN')} steps
          </span>
          <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--amber)' }}>{Math.round(progress)}%</span>
        </div>
        <div style={{ height: 7, background: 'var(--border)', borderRadius: 4, overflow: 'hidden' }}>
          <div style={{
            height: '100%',
            width: `${progress}%`,
            background: progress >= 100 ? 'var(--green)' : 'linear-gradient(90deg, #FFB300, #FFD700)',
            borderRadius: 4,
            transition: 'width 1.2s cubic-bezier(0.4,0,0.2,1)',
            boxShadow: progress >= 100 ? '0 0 8px rgba(0,200,83,0.6)' : '0 0 6px rgba(255,179,0,0.5)',
          }}/>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
          {target - current > 0 ? `${(target - current).toLocaleString('en-IN')} steps remaining` : '🎉 Goal reached!'}
        </span>
        {!claimed ? (
          <button onClick={claim}
            disabled={current < target}
            style={{
              background: current >= target ? 'var(--primary-gradient)' : 'rgba(255,255,255,0.06)',
              border: 'none', borderRadius: 'var(--radius-full)',
              color: current >= target ? 'white' : 'var(--text-muted)',
              fontSize: 10, fontWeight: 700, padding: '5px 12px',
              cursor: current >= target ? 'pointer' : 'default',
              transition: 'all 0.2s ease',
            }}>Claim Reward</button>
        ) : (
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--green)' }}>✅ Claimed!</span>
        )}
      </div>
    </div>
  );
}

function AnimatedCounter({ target, prefix = '', suffix = '', duration = 1800 }) {
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
      else setCount(target);
    };
    requestAnimationFrame(tick);
  }, [target, duration]);

  return <span style={{ animation: 'count-up 0.4s ease forwards' }}>{prefix}{count.toLocaleString('en-IN')}{suffix}</span>;
}

function HealthScoreRing({ score = 78 }) {
  const r = 54;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - score / 100);

  return (
    <div style={{ position: 'relative', width: 130, height: 130, flexShrink: 0 }}>
      <svg width="130" height="130" viewBox="0 0 130 130" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="65" cy="65" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8"/>
        <circle
          cx="65" cy="65" r={r}
          fill="none"
          stroke="url(#healthGrad)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4,0,0.2,1)' }}
        />
        <defs>
          <linearGradient id="healthGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E10600"/>
            <stop offset="100%" stopColor="#FF4D6D"/>
          </linearGradient>
        </defs>
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{ fontSize: 26, fontWeight: 800, lineHeight: 1, color: 'white' }}>{score}</span>
        <span style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 500, marginTop: 2 }}>Health Score</span>
      </div>
    </div>
  );
}

const services = [
  { id: 'doctors',    icon: '🩺', label: 'Doctor',       sub: 'Consult Now' },
  { id: 'pharmacy',   icon: '💊', label: 'Pharmacy',     sub: 'Order Meds' },
  { id: 'insurance',  icon: '🛡️', label: 'Insurance',   sub: 'Secure Life' },
  { id: 'sos',        icon: '🚨', label: 'Emergency',    sub: 'SOS Alert' },
  { id: 'rewards',    icon: '🏆', label: 'Rewards',      sub: 'Earn SPT' },
  { id: 'swasthscore',icon: '⭐', label: 'SwasthScore',  sub: 'AI Health IQ' },
  { id: 'family',     icon: '👨‍👩‍👧',label: 'Family',      sub: 'Protection' },
  { id: 'claims',     icon: '📋', label: 'Claims',       sub: 'Zero Paperwork' },
  { id: 'invest',     icon: '🛡️', label: 'Value Vault',  sub: 'Growth Engine' },
  { id: 'healthcard', icon: '💳', label: 'Health Card',  sub: 'Digital ID' },
  { id: 'wallet',     icon: '🪙', label: 'Tokens',       sub: 'Your Wallet' },
];

const transactions = [
  { type: 'credit', label: 'Health Score Bonus', amount: '+120 SPT', time: '2h ago', icon: '🏆' },
  { type: 'debit', label: 'Dr. Sharma Consult', amount: '-200 SPT', time: '1d ago', icon: '🩺' },
  { type: 'credit', label: 'Daily Steps Reward', amount: '+50 SPT', time: '2d ago', icon: '👟' },
  { type: 'credit', label: 'Medicine Reminder', amount: '+30 SPT', time: '3d ago', icon: '💊' },
];

export default function HomeScreen({ onNavigate }) {
  const [visible, setVisible] = useState(false);
  const [swipeHint, setSwipeHint] = useState(null);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const touchStartTime = useRef(0);
  const longPressTimer = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchStartTime.current = Date.now();
    longPressTimer.current = setTimeout(() => {
      setSwipeHint('mine');
      setTimeout(() => { setSwipeHint(null); onNavigate('wallet'); }, 700);
    }, 600);
  };

  const handleTouchEnd = (e) => {
    clearTimeout(longPressTimer.current);
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    const dt = Date.now() - touchStartTime.current;
    if (dt > 600) return;
    if (Math.abs(dx) < 40 || Math.abs(dy) > Math.abs(dx)) return;
    if (dx < -40) {
      setSwipeHint('doctor');
      setTimeout(() => { setSwipeHint(null); onNavigate('doctors'); }, 500);
    } else if (dx > 40) {
      setSwipeHint('sos');
      setTimeout(() => { setSwipeHint(null); onNavigate('sos'); }, 500);
    }
  };

  const handleTouchMove = () => { clearTimeout(longPressTimer.current); };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchMove={handleTouchMove}
      style={{
        padding: '16px 16px calc(var(--nav-height) + 24px)',
        maxWidth: 680,
        margin: '0 auto',
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : 'translateY(12px)',
        transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
        position: 'relative',
      }}>
      {swipeHint && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 350,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          pointerEvents: 'none',
          animation: 'fade-in 0.15s ease',
        }}>
          <div style={{
            background: swipeHint === 'sos' ? 'rgba(225,6,0,0.9)' : 'rgba(21,21,21,0.92)',
            border: `2px solid ${swipeHint === 'sos' ? '#E10600' : swipeHint === 'doctor' ? '#38BDF8' : '#FFB300'}`,
            borderRadius: 20, padding: '20px 32px', textAlign: 'center',
            backdropFilter: 'blur(12px)',
            boxShadow: `0 0 40px ${swipeHint === 'sos' ? 'rgba(225,6,0,0.5)' : 'rgba(56,189,248,0.3)'}`,
          }}>
            <p style={{ fontSize: 36, marginBottom: 4 }}>
              {swipeHint === 'sos' ? '🆘' : swipeHint === 'doctor' ? '🩺' : '⛏️'}
            </p>
            <p style={{ fontSize: 14, fontWeight: 800, color: 'white' }}>
              {swipeHint === 'sos' ? 'Emergency SOS' : swipeHint === 'doctor' ? 'Book Doctor' : 'Mining Tokens'}
            </p>
          </div>
        </div>
      )}
      <div className="glass-card" style={{
        padding: 20,
        background: 'linear-gradient(135deg, rgba(225,6,0,0.12) 0%, rgba(21,21,21,0.95) 60%)',
        border: '1px solid rgba(225,6,0,0.2)',
        marginBottom: 20,
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -40, right: -40,
          width: 160, height: 160,
          borderRadius: '50%',
          background: 'var(--primary-glow)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12, position: 'relative' }}>
          <TierBadge score={78} />
          <HealthRings steps={8432} sleep={7.2} heart={68} />
        </div>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center', position: 'relative' }}>
          <HealthScoreRing score={78} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ marginBottom: 8 }}>
              <p style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500, marginBottom: 2 }}>SPT Token Balance</p>
              <p style={{ fontSize: 28, fontWeight: 900, lineHeight: 1, letterSpacing: '-1px', color: 'white' }}>
                <AnimatedCounter target={12480} />
                <span style={{ fontSize: 14, color: 'var(--primary)', fontWeight: 600, marginLeft: 4 }}>SPT</span>
              </p>
              <p style={{ fontSize: 12, color: 'var(--green)', fontWeight: 500, marginTop: 3 }}>
                ≈ ₹<AnimatedCounter target={3744} duration={2000} /> INR
              </p>
            </div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
              <span className="badge badge-green">+12.4% this week</span>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 4,
                background: 'rgba(0,200,83,0.1)', border: '1px solid rgba(0,200,83,0.2)',
                borderRadius: 'var(--radius-full)', padding: '3px 9px',
                fontSize: 10, fontWeight: 700, color: 'var(--green)',
              }}>🛡️ Protected Today</div>
            </div>
            <button
              className="btn-primary"
              onClick={() => onNavigate('wallet')}
              style={{ fontSize: 13, padding: '10px 20px', minHeight: 40 }}
            >
              ⛏️ Mine Now
            </button>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Steps Today', value: '8,432', icon: '👟', color: 'var(--green)', pct: 84 },
          { label: 'Water (ml)', value: '1,800', icon: '💧', color: '#38BDF8', pct: 60 },
          { label: 'Sleep (hrs)', value: '7.2', icon: '😴', color: 'var(--amber)', pct: 72 },
        ].map((stat) => (
          <div key={stat.label} className="glass-card" style={{
            flex: 1, padding: '14px 12px', textAlign: 'center',
          }}>
            <div style={{ fontSize: 20, marginBottom: 4 }}>{stat.icon}</div>
            <div style={{ fontSize: 15, fontWeight: 700 }}>{stat.value}</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 6 }}>{stat.label}</div>
            <div style={{ height: 3, background: 'var(--border)', borderRadius: 4, overflow: 'hidden' }}>
              <div style={{
                height: '100%', width: `${stat.pct}%`,
                background: stat.color, borderRadius: 4,
                transition: 'width 1s cubic-bezier(0.4,0,0.2,1)',
              }} />
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 20 }}>
        <DailyMissionCard />
      </div>

      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2 className="section-title">Services</h2>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>All Services →</span>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(72px, 1fr))',
          gap: 10,
        }}>
          {services.map((svc) => (
            <button
              key={svc.id}
              onClick={() => onNavigate(svc.id)}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)',
                padding: '14px 8px',
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', gap: 6,
                cursor: 'pointer',
                transition: 'all var(--duration-normal) var(--transition)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-active)';
                e.currentTarget.style.background = 'var(--primary-glow)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.background = 'var(--bg-card)';
                e.currentTarget.style.transform = 'none';
              }}
            >
              <span style={{ fontSize: 22 }}>{svc.icon}</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.2, textAlign: 'center' }}>{svc.label}</span>
              <span style={{ fontSize: 9, color: 'var(--text-muted)', textAlign: 'center' }}>{svc.sub}</span>
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <div style={{
          display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4,
          scrollbarWidth: 'none',
        }}>
          {[
            { icon: '🏛️', label: 'IRDAI Compliant', color: 'rgba(0,200,83,0.15)', border: 'rgba(0,200,83,0.25)', text: 'var(--green)' },
            { icon: '⛓️', label: 'Blockchain Secured', color: 'rgba(225,6,0,0.1)', border: 'rgba(225,6,0,0.25)', text: 'var(--primary)' },
            { icon: '🔒', label: '256-bit Encrypted', color: 'rgba(56,189,248,0.1)', border: 'rgba(56,189,248,0.25)', text: '#38BDF8' },
            { icon: '✅', label: 'Polygon Verified', color: 'rgba(167,139,250,0.1)', border: 'rgba(167,139,250,0.25)', text: '#a78bfa' },
          ].map(b => (
            <div key={b.label} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: b.color, border: `1px solid ${b.border}`,
              borderRadius: 'var(--radius-full)', padding: '6px 12px',
              flexShrink: 0,
            }}>
              <span style={{ fontSize: 13 }}>{b.icon}</span>
              <span style={{ fontSize: 10, fontWeight: 700, color: b.text, whiteSpace: 'nowrap' }}>{b.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2 className="section-title">Recent Activity</h2>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>View All →</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {transactions.map((tx, i) => (
            <div key={i} className="glass-card" style={{
              padding: '12px 14px',
              display: 'flex', alignItems: 'center', gap: 12,
              animation: `slide-up ${0.3 + i * 0.1}s ease forwards`,
            }}>
              <div style={{
                width: 38, height: 38,
                borderRadius: 'var(--radius-sm)',
                background: tx.type === 'credit' ? 'rgba(0,200,83,0.1)' : 'rgba(225,6,0,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 18, flexShrink: 0,
              }}>
                {tx.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.3 }}>{tx.label}</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{tx.time}</p>
              </div>
              <p style={{
                fontSize: 14, fontWeight: 700,
                color: tx.type === 'credit' ? 'var(--green)' : 'var(--primary)',
                flexShrink: 0,
              }}>
                {tx.amount}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        display: 'flex', gap: 8, justifyContent: 'center', alignItems: 'center',
        padding: '10px 0', marginBottom: 8,
      }}>
        {[
          { label: '← Swipe left', sub: 'Book Doctor', color: '#38BDF8' },
          { label: 'Long press', sub: 'Mine Tokens', color: '#FFB300' },
          { label: 'Swipe right →', sub: 'Emergency', color: 'var(--primary)' },
        ].map(g => (
          <div key={g.label} style={{ flex: 1, textAlign: 'center' }}>
            <p style={{ fontSize: 9, fontWeight: 700, color: g.color, marginBottom: 1 }}>{g.label}</p>
            <p style={{ fontSize: 8, color: 'var(--text-muted)' }}>{g.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
