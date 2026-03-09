import { useState, useEffect, useRef, useCallback } from 'react';

function useAnimatedValue(target, duration = 400) {
  const [val, setVal] = useState(target);
  const rafRef = useRef(null);
  const prevRef = useRef(target);

  useEffect(() => {
    cancelAnimationFrame(rafRef.current);
    const from = prevRef.current;
    const start = Date.now();
    const tick = () => {
      const p = Math.min((Date.now() - start) / duration, 1);
      const e = p < 0.5 ? 2 * p * p : -1 + (4 - 2 * p) * p;
      const cur = from + (target - from) * e;
      setVal(cur);
      if (p < 1) rafRef.current = requestAnimationFrame(tick);
      else { setVal(target); prevRef.current = target; }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration]);

  return val;
}

function AnimatedNum({ value, prefix = '', suffix = '', decimals = 0 }) {
  const animated = useAnimatedValue(value, 380);
  const display = decimals
    ? animated.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    : Math.round(animated).toLocaleString('en-IN');
  return <span style={{ fontVariantNumeric: 'tabular-nums' }}>{prefix}{display}{suffix}</span>;
}

const PLANS = [
  {
    id: 'basic',
    name: 'Swasth Secure',
    tagline: 'Perfect for first-time buyers',
    cover: 500000,
    coverLabel: '₹5 Lakhs',
    icon: '🛡️',
    color: 'var(--green)',
    colorRaw: '#00C853',
    benefits: ['Hospitalisation cover', 'Day-care procedures', 'Ambulance charges'],
    premiums: { daily: 45, weekly: 310, monthly: 1200 },
    growthRate: 0.24,
    growthLabel: '24%',
    targetCover: 620000,
  },
  {
    id: 'gold',
    name: 'Swasth Gold',
    tagline: 'Best value for families',
    cover: 2500000,
    coverLabel: '₹25 Lakhs',
    icon: '🏅',
    color: 'var(--amber)',
    colorRaw: '#FFB300',
    benefits: ['Zero co-payment', 'Critical illness rider', 'Health rewards 2×'],
    premiums: { daily: 110, weekly: 750, monthly: 2800 },
    growthRate: 0.31,
    growthLabel: '31%',
    targetCover: 3275000,
    active: true,
  },
  {
    id: 'platinum',
    name: 'Swasth Platinum',
    tagline: 'Premium complete protection',
    cover: 10000000,
    coverLabel: '₹1 Crore',
    icon: '💎',
    color: '#a78bfa',
    colorRaw: '#a78bfa',
    benefits: ['Global coverage', 'eVTOL Air Ambulance', 'Dedicated health manager'],
    premiums: { daily: 280, weekly: 1900, monthly: 6999 },
    growthRate: 0.38,
    growthLabel: '38%',
    targetCover: 13800000,
  },
];

const FREQUENCIES = [
  { id: 'daily',   label: 'Daily',   bonus: 2,  bonusLabel: '+2% Token Bonus',  icon: '⚡', desc: 'Pay as you go' },
  { id: 'weekly',  label: 'Weekly',  bonus: 5,  bonusLabel: '+5% Token Bonus',  icon: '📅', desc: 'Most flexible' },
  { id: 'monthly', label: 'Monthly', bonus: 10, bonusLabel: '+10% Token Bonus', icon: '🏆', desc: 'Best savings'  },
];

const PAYMENT_HISTORY = [
  { date: 'Feb 26', status: 'paid', amount: null },
  { date: 'Feb 19', status: 'paid', amount: null },
  { date: 'Feb 12', status: 'paid', amount: null },
  { date: 'Feb 5',  status: 'paid', amount: null },
  { date: 'Jan 29', status: 'paid', amount: null },
  { date: 'Jan 22', status: 'missed', amount: null },
  { date: 'Jan 15', status: 'paid', amount: null },
  { date: 'Jan 8',  status: 'paid', amount: null },
  { date: 'Jan 1',  status: 'paid', amount: null },
  { date: 'Dec 25', status: 'paid', amount: null },
  { date: 'Mar 5',  status: 'due', amount: null },
];

function generateMiniChart(base, rate, points = 24) {
  const data = [];
  let v = base;
  const trend = (base * (1 + rate) - base) / points;
  for (let i = 0; i < points; i++) {
    v += trend + (Math.random() - 0.44) * base * 0.015;
    data.push(Math.max(base * 0.95, v));
  }
  data[data.length - 1] = base * (1 + rate);
  return data;
}

function MiniGrowthChart({ data, color = '#00C853', height = 52 }) {
  const W = 200, H = height;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * W;
    const y = H - 4 - ((v - min) / range) * (H - 8);
    return `${x},${y}`;
  }).join(' ');
  const area = `M ${0},${H} L ${pts.split(' ').map(p => p).join(' L ')} L ${W},${H} Z`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ width: '100%', height }}>
      <defs>
        <linearGradient id={`mg-${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#mg-${color.replace('#','')})`} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FrequencyToggle({ value, onChange }) {
  const containerRef = useRef(null);
  const [sliderStyle, setSliderStyle] = useState({});

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const idx = FREQUENCIES.findIndex(f => f.id === value);
    const items = el.querySelectorAll('[data-freq-btn]');
    if (items[idx]) {
      const { offsetLeft, offsetWidth } = items[idx];
      setSliderStyle({ left: offsetLeft, width: offsetWidth });
    }
  }, [value]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        display: 'flex',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid var(--border)',
        borderRadius: 999,
        padding: 3,
        gap: 0,
      }}
    >
      <div style={{
        position: 'absolute',
        top: 3, height: 'calc(100% - 6px)',
        background: 'var(--primary-gradient)',
        borderRadius: 999,
        transition: 'left 0.25s cubic-bezier(0.4,0,0.2,1), width 0.25s cubic-bezier(0.4,0,0.2,1)',
        boxShadow: '0 0 12px rgba(225,6,0,0.4)',
        zIndex: 0,
        ...sliderStyle,
      }} />
      {FREQUENCIES.map(f => (
        <button
          key={f.id}
          data-freq-btn
          onClick={() => onChange(f.id)}
          style={{
            flex: 1, padding: '9px 16px',
            borderRadius: 999, border: 'none',
            background: 'transparent',
            color: value === f.id ? 'white' : 'var(--text-muted)',
            fontSize: 13, fontWeight: value === f.id ? 700 : 500,
            cursor: 'pointer', position: 'relative', zIndex: 1,
            transition: 'color 0.2s ease',
            whiteSpace: 'nowrap',
          }}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

function AutoPayToggle({ enabled, onChange }) {
  return (
    <div
      onClick={() => onChange(!enabled)}
      style={{
        width: 46, height: 26, borderRadius: 13,
        background: enabled ? 'var(--primary-gradient)' : 'rgba(255,255,255,0.1)',
        border: `1px solid ${enabled ? 'var(--primary)' : 'var(--border)'}`,
        cursor: 'pointer', position: 'relative',
        transition: 'all 0.25s ease',
        boxShadow: enabled ? '0 0 8px rgba(225,6,0,0.35)' : 'none',
        flexShrink: 0,
      }}
    >
      <div style={{
        width: 18, height: 18, borderRadius: '50%',
        background: 'white',
        position: 'absolute', top: 3,
        left: enabled ? 23 : 3,
        transition: 'left 0.25s cubic-bezier(0.4,0,0.2,1)',
        boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
      }} />
    </div>
  );
}

function PlanCard({ plan, freq, selected, onSelect, miniData }) {
  const premium = plan.premiums[freq];
  const freqObj = FREQUENCIES.find(f => f.id === freq);
  const isActive = plan.active;

  return (
    <div
      onClick={() => onSelect(plan.id)}
      style={{
        background: selected
          ? `linear-gradient(145deg, ${plan.colorRaw}14 0%, rgba(21,21,21,0.98) 100%)`
          : 'rgba(255,255,255,0.03)',
        border: `1.5px solid ${selected ? plan.colorRaw + '55' : 'rgba(255,255,255,0.08)'}`,
        borderRadius: 22,
        padding: '18px 18px 16px',
        cursor: 'pointer',
        transition: 'all 0.28s cubic-bezier(0.4,0,0.2,1)',
        boxShadow: selected ? `0 0 32px ${plan.colorRaw}22` : 'none',
        transform: selected ? 'translateY(-2px)' : 'none',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => { if (!selected) { e.currentTarget.style.borderColor = plan.colorRaw + '33'; e.currentTarget.style.transform = 'translateY(-1px)'; } }}
      onMouseLeave={e => { if (!selected) { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.transform = 'none'; } }}
    >
      {selected && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 2,
          background: `linear-gradient(90deg, ${plan.colorRaw}, ${plan.colorRaw}88)`,
        }} />
      )}
      {isActive && (
        <div style={{
          position: 'absolute', top: 14, right: 14,
          background: 'var(--primary-gradient)', color: 'white',
          fontSize: 9, fontWeight: 800, letterSpacing: '0.8px',
          padding: '3px 8px', borderRadius: 6,
        }}>ACTIVE</div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
        <div style={{
          width: 42, height: 42, borderRadius: 12,
          background: `${plan.colorRaw}18`,
          border: `1px solid ${plan.colorRaw}30`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 20, flexShrink: 0,
        }}>{plan.icon}</div>
        <div>
          <p style={{ fontSize: 15, fontWeight: 800, lineHeight: 1.2 }}>{plan.name}</p>
          <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{plan.tagline}</p>
        </div>
      </div>

      <div style={{
        display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 3,
      }}>
        <span style={{ fontSize: 32, fontWeight: 900, letterSpacing: '-1px', color: 'white' }}>
          <AnimatedNum value={premium} prefix="₹" />
        </span>
        <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 }}>/ {freq}</span>
      </div>

      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 5,
        background: `${plan.colorRaw}14`, border: `1px solid ${plan.colorRaw}28`,
        borderRadius: 6, padding: '3px 8px', marginBottom: 10,
        fontSize: 11, color: plan.color, fontWeight: 600,
      }}>
        <span>📈</span>
        <span>Coverage: <strong>{plan.coverLabel}</strong></span>
      </div>

      <div style={{ marginBottom: 12 }}>
        <MiniGrowthChart data={miniData} color={plan.colorRaw} height={48} />
        <p style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4, lineHeight: 1.5 }}>
          With 80+ health score, your coverage could reach{' '}
          <strong style={{ color: plan.color }}>
            ₹{(plan.targetCover / 100000).toFixed(1)}L
          </strong>{' '}
          in 1 year
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 14 }}>
        {plan.benefits.map(b => (
          <div key={b} style={{ display: 'flex', gap: 7, alignItems: 'center' }}>
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: plan.colorRaw, flexShrink: 0 }} />
            <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{b}</span>
          </div>
        ))}
      </div>

      <div style={{
        background: 'rgba(0,200,83,0.07)', border: '1px solid rgba(0,200,83,0.18)',
        borderRadius: 8, padding: '7px 10px', marginBottom: 14,
        display: 'flex', alignItems: 'center', gap: 6,
      }}>
        <span style={{ fontSize: 14 }}>{freqObj.icon}</span>
        <div>
          <p style={{ fontSize: 11, color: 'var(--green)', fontWeight: 700 }}>{freqObj.bonusLabel}</p>
          <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>for {freq} payers · {freqObj.desc}</p>
        </div>
      </div>

      <button
        onClick={e => { e.stopPropagation(); onSelect(plan.id); }}
        style={{
          width: '100%', minHeight: 42,
          background: selected ? `linear-gradient(135deg, ${plan.colorRaw} 0%, ${plan.colorRaw}cc 100%)` : 'rgba(255,255,255,0.06)',
          border: `1px solid ${selected ? plan.colorRaw : 'var(--border)'}`,
          borderRadius: 'var(--radius-full)',
          color: selected ? 'white' : 'var(--text-secondary)',
          fontSize: 13, fontWeight: 700, cursor: 'pointer',
          transition: 'all 0.2s ease',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          boxShadow: selected ? `0 0 16px ${plan.colorRaw}44` : 'none',
        }}
      >
        {selected ? '✓ Plan Selected' : 'Select Plan'}
      </button>

      <div style={{
        marginTop: 10, textAlign: 'center',
        fontSize: 10, color: 'var(--green)', fontWeight: 500,
      }}>
        🟢 Flexible Payment Options Available
      </div>
    </div>
  );
}

function PremiumStreakTimeline({ freq }) {
  const history = [...PAYMENT_HISTORY].sort((a, b) => {
    const order = { paid: 0, due: 1, missed: 2 };
    return order[a.status] - order[b.status];
  });

  const paid = PAYMENT_HISTORY.filter(h => h.status === 'paid').length;
  const missed = PAYMENT_HISTORY.filter(h => h.status === 'missed').length;
  const plan = PLANS.find(p => p.active) || PLANS[1];

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
      borderRadius: 20, padding: 18,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700 }}>Premium Tracker</h3>
        <span style={{
          background: 'rgba(0,200,83,0.1)', border: '1px solid rgba(0,200,83,0.2)',
          borderRadius: 8, padding: '3px 10px', fontSize: 11, fontWeight: 700, color: 'var(--green)',
        }}>🔥 {paid - missed} Week Streak</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 16 }}>
        {[
          { label: 'Paid', value: paid, color: 'var(--green)', icon: '✅' },
          { label: 'Total Paid', value: `₹${(paid * plan.premiums[freq]).toLocaleString('en-IN')}`, color: 'white', icon: '💰' },
          { label: 'Rewards', value: `+${Math.round(paid * plan.premiums[freq] * 0.05)} SPT`, color: 'var(--amber)', icon: '🪙' },
          { label: 'Missed', value: missed, color: missed > 0 ? 'var(--critical)' : 'var(--green)', icon: missed > 0 ? '⚠️' : '✓' },
        ].map(s => (
          <div key={s.label} style={{
            background: 'var(--bg-main)', borderRadius: 12, padding: '10px 8px', textAlign: 'center',
          }}>
            <div style={{ fontSize: 16, marginBottom: 3 }}>{s.icon}</div>
            <div style={{ fontSize: 14, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 8 }}>
        <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10 }}>Payment Timeline</p>
        <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end', overflowX: 'auto', paddingBottom: 6, scrollbarWidth: 'none' }}>
          {PAYMENT_HISTORY.map((h, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, flexShrink: 0 }}>
              <div style={{
                width: h.status === 'due' ? 14 : 12, height: h.status === 'due' ? 14 : 12,
                borderRadius: '50%',
                background: h.status === 'paid' ? 'var(--green)' : h.status === 'due' ? 'var(--amber)' : 'var(--critical)',
                boxShadow: h.status === 'due' ? '0 0 8px rgba(255,179,0,0.6)' : h.status === 'paid' ? '0 0 4px rgba(0,200,83,0.4)' : 'none',
                animation: h.status === 'due' ? 'pulse-glow 1.5s infinite' : 'none',
                border: `1.5px solid ${h.status === 'paid' ? 'rgba(0,200,83,0.4)' : h.status === 'due' ? 'rgba(255,179,0,0.6)' : 'rgba(255,23,68,0.5)'}`,
              }} />
              {i < PAYMENT_HISTORY.length - 1 && (
                <div style={{
                  position: 'absolute',
                  width: 24, height: 1,
                  background: 'var(--border)',
                }} />
              )}
              <span style={{ fontSize: 9, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{h.date}</span>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 14, marginTop: 10 }}>
          {[
            { color: 'var(--green)', label: 'Paid' },
            { color: 'var(--amber)', label: 'Due' },
            { color: 'var(--critical)', label: 'Missed' },
          ].map(l => (
            <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: l.color }} />
              <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>

      {missed > 0 && (
        <div style={{
          background: 'rgba(255,23,68,0.07)', border: '1px solid rgba(255,23,68,0.2)',
          borderRadius: 10, padding: '8px 12px', marginTop: 10,
          fontSize: 11, color: 'var(--critical)', fontWeight: 500,
        }}>
          ⚠️ {missed} missed payment · Grace period: 7 days remaining · Coverage active
        </div>
      )}
    </div>
  );
}

function StreakCalendar({ freq }) {
  const months = ['Feb 2026', 'Jan 2026', 'Dec 2025'];
  const days = ['M','T','W','T','F','S','S'];

  const calData = {
    'Feb 2026': [
      null,null,'paid','paid','paid','paid','paid',
      'paid','paid','paid','paid','paid','paid','paid',
      'paid','paid','paid','missed','paid','paid','paid',
      'paid','paid','paid','due','due','due','due',
    ],
    'Jan 2026': [
      'paid','paid','paid','paid','paid','paid','paid',
      'paid','paid','paid','paid','paid','bonus','paid',
      'paid','paid','paid','paid','paid','paid','paid',
      'paid','paid','paid','paid','missed','paid','paid',
      'paid','paid','paid',
    ],
    'Dec 2025': [
      null,'paid','paid','paid','paid','paid','paid',
      'paid','paid','bonus','paid','paid','paid','paid',
      'paid','paid','paid','paid','paid','paid','paid',
      'paid','paid','paid','paid','paid','paid','paid',
      'paid','paid','paid',
    ],
  };

  const [activeMonth, setActiveMonth] = useState('Feb 2026');
  const data = calData[activeMonth] || [];

  const colorMap = {
    paid: 'var(--green)',
    missed: 'var(--critical)',
    due: 'var(--amber)',
    bonus: '#FFD700',
  };
  const bgMap = {
    paid: 'rgba(0,200,83,0.15)',
    missed: 'rgba(255,23,68,0.15)',
    due: 'rgba(255,179,0,0.15)',
    bonus: 'rgba(255,215,0,0.2)',
  };

  const paid   = data.filter(d => d === 'paid').length;
  const missed = data.filter(d => d === 'missed').length;
  const bonus  = data.filter(d => d === 'bonus').length;

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
      borderRadius: 20, padding: 18,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div>
          <p style={{ fontSize: 14, fontWeight: 800 }}>📆 Streak Calendar</p>
          <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>Payment history at a glance</p>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {months.map(m => (
            <button key={m} onClick={() => setActiveMonth(m)} style={{
              padding: '4px 8px', borderRadius: 8, fontSize: 10, fontWeight: 600,
              background: activeMonth === m ? 'var(--primary-gradient)' : 'rgba(255,255,255,0.04)',
              border: `1px solid ${activeMonth === m ? 'transparent' : 'var(--border)'}`,
              color: activeMonth === m ? 'white' : 'var(--text-muted)',
              cursor: 'pointer',
            }}>{m.split(' ')[0]}</button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginBottom: 10 }}>
        {days.map((d, i) => (
          <div key={i} style={{ textAlign: 'center', fontSize: 9, color: 'var(--text-muted)', fontWeight: 600, paddingBottom: 4 }}>{d}</div>
        ))}
        {data.map((status, i) => (
          <div key={i} style={{
            aspectRatio: '1',
            borderRadius: 6,
            background: status ? bgMap[status] : 'transparent',
            border: status ? `1px solid ${colorMap[status]}40` : '1px solid transparent',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 9, color: status ? colorMap[status] : 'transparent',
            fontWeight: 700,
            transition: 'all 0.2s ease',
            cursor: status ? 'default' : 'default',
          }}>
            {status === 'bonus' ? '★' : status === 'paid' ? '✓' : status === 'missed' ? '✗' : status === 'due' ? '·' : ''}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
        {[
          { color: 'var(--green)',    bg: 'rgba(0,200,83,0.15)',   label: `Paid (${paid})` },
          { color: 'var(--amber)',    bg: 'rgba(255,179,0,0.15)',  label: 'Due' },
          { color: 'var(--critical)', bg: 'rgba(255,23,68,0.15)', label: `Missed (${missed})` },
          { color: '#FFD700',         bg: 'rgba(255,215,0,0.18)', label: `Bonus (${bonus})` },
        ].map(l => (
          <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ width: 12, height: 12, borderRadius: 3, background: l.bg, border: `1px solid ${l.color}40` }}/>
            <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{l.label}</span>
          </div>
        ))}
      </div>
      {bonus > 0 && (
        <div style={{
          background: 'rgba(255,215,0,0.07)', border: '1px solid rgba(255,215,0,0.2)',
          borderRadius: 8, padding: '7px 10px', fontSize: 11, color: '#FFD700', fontWeight: 600,
        }}>
          ⭐ {bonus} bonus day{bonus > 1 ? 's' : ''} unlocked — health streak maintained!
        </div>
      )}
    </div>
  );
}

function PremiumBreakdownDrawer({ plan, freq }) {
  const [open, setOpen] = useState(false);
  if (!plan) return null;

  const base = plan.premiums[freq];
  const riskFactor = Math.round(base * 0.12);
  const healthDiscount = Math.round(base * -0.08);
  const healthMultiplier = Math.round(base * -0.05);
  const rewardCredit = Math.round(base * -0.03);
  const final = base + riskFactor + healthDiscount + healthMultiplier + rewardCredit;

  const rows = [
    { label: 'Base Premium',        value: base,             color: 'white',             sign: '' },
    { label: 'Risk Factor (Age)',    value: riskFactor,       color: 'var(--amber)',       sign: '+' },
    { label: 'Health Score Discount', value: healthDiscount,  color: 'var(--green)',       sign: '' },
    { label: 'No-Claim Multiplier',  value: healthMultiplier, color: 'var(--green)',       sign: '' },
    { label: 'Reward Credit',        value: rewardCredit,     color: '#38BDF8',            sign: '' },
  ];

  return (
    <div style={{ marginBottom: 20 }}>
      <button onClick={() => setOpen(o => !o)} style={{
        width: '100%', background: 'rgba(255,255,255,0.03)',
        border: '1px solid var(--border)', borderRadius: 14,
        padding: '12px 16px', cursor: 'pointer', color: 'white',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        transition: 'background 0.2s ease',
      }}>
        <span style={{ fontSize: 13, fontWeight: 700 }}>🧾 Smart Premium Breakdown</span>
        <span style={{ fontSize: 18, color: 'var(--text-muted)', transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s ease' }}>▾</span>
      </button>
      {open && (
        <div style={{
          background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)',
          borderTop: 'none', borderRadius: '0 0 14px 14px',
          padding: '14px 16px',
          animation: 'slide-up 0.25s ease',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 12 }}>
            {rows.map((row, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{row.label}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: row.color }}>
                  {row.value < 0 ? `−₹${Math.abs(row.value).toLocaleString('en-IN')}` : `${row.sign}₹${row.value.toLocaleString('en-IN')}`}
                </span>
              </div>
            ))}
          </div>
          <div style={{ height: 1, background: 'var(--border)', marginBottom: 10 }}/>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, fontWeight: 800 }}>You Pay</span>
            <span style={{ fontSize: 18, fontWeight: 900, color: 'var(--primary)' }}>₹{final.toLocaleString('en-IN')} / {freq}</span>
          </div>
          <p style={{ fontSize: 10, color: 'var(--green)', marginTop: 8, fontWeight: 600 }}>
            ✅ Saving ₹{Math.abs(healthDiscount + healthMultiplier + rewardCredit).toLocaleString('en-IN')} thanks to your health score & loyalty
          </p>
        </div>
      )}
    </div>
  );
}

function AutoPaySection({ freq, plan, autoPay, onToggle }) {
  if (!plan) return null;
  const freqObj = FREQUENCIES.find(f => f.id === freq);
  const premium = plan.premiums[freq];

  return (
    <div style={{
      background: autoPay
        ? 'linear-gradient(135deg, rgba(0,200,83,0.07) 0%, rgba(21,21,21,0.97) 100%)'
        : 'rgba(255,255,255,0.03)',
      border: `1px solid ${autoPay ? 'rgba(0,200,83,0.25)' : 'var(--border)'}`,
      borderRadius: 20, padding: 18,
      transition: 'all 0.3s ease',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <div>
          <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 2 }}>Smart Auto-Pay</h3>
          <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>Never miss a payment — recommended</p>
        </div>
        <AutoPayToggle enabled={autoPay} onChange={onToggle} />
      </div>

      {autoPay && (
        <div style={{ animation: 'slide-up 0.3s ease' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
            {[
              { icon: '📱', label: 'UPI Auto-Debit', sub: 'rahul@okaxis', action: 'Primary' },
              { icon: '🪙', label: 'Swasth Wallet', sub: `Balance: ₹3,744`, action: 'Fallback' },
            ].map(m => (
              <div key={m.label} style={{
                display: 'flex', gap: 10, alignItems: 'center',
                background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
                borderRadius: 12, padding: '10px 12px',
              }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>{m.icon}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 12, fontWeight: 600 }}>{m.label}</p>
                  <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>{m.sub}</p>
                </div>
                <span style={{
                  fontSize: 10, fontWeight: 700, color: 'var(--green)',
                  background: 'rgba(0,200,83,0.1)', borderRadius: 6, padding: '2px 7px',
                }}>{m.action}</span>
              </div>
            ))}
          </div>

          <div style={{
            background: 'rgba(0,200,83,0.06)', border: '1px solid rgba(0,200,83,0.15)',
            borderRadius: 10, padding: '10px 12px',
          }}>
            <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--green)', marginBottom: 4 }}>
              📅 Next Auto-Debit
            </p>
            <p style={{ fontSize: 13, fontWeight: 700 }}>
              <AnimatedNum value={premium} prefix="₹" /> on{' '}
              {freq === 'daily' ? 'tomorrow' : freq === 'weekly' ? 'Mar 5, 2026' : 'Mar 26, 2026'}
            </p>
            <p style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>
              🔔 You'll be notified 24h before every debit
            </p>
          </div>
        </div>
      )}

      {!autoPay && (
        <div style={{
          background: 'rgba(255,179,0,0.06)', border: '1px solid rgba(255,179,0,0.15)',
          borderRadius: 10, padding: '9px 12px', fontSize: 11, color: 'var(--amber)',
        }}>
          ⚠️ Enable Auto-Pay to earn extra +{freqObj.bonus}% token rewards and never lose coverage
        </div>
      )}
    </div>
  );
}

function GrowthComparison({ plan, freq }) {
  if (!plan) return null;
  const annual = plan.premiums.monthly * 12;
  const projectedGain = Math.round(annual * plan.growthRate);

  return (
    <div style={{
      background: 'linear-gradient(135deg, rgba(225,6,0,0.08) 0%, rgba(21,21,21,0.97) 100%)',
      border: '1px solid rgba(225,6,0,0.18)',
      borderRadius: 20, padding: 18,
    }}>
      <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>🧠 Asset Intelligence</h3>
      <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 14 }}>
        Your insurance outperforms traditional savings instruments
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, marginBottom: 14 }}>
        {[
          { label: 'vs Fixed Deposit', gain: '+38.4%', color: 'var(--green)' },
          { label: 'vs Mutual Fund', gain: '+14.2%', color: 'var(--green)' },
          { label: 'vs Gold', gain: '+9.8%', color: 'var(--green)' },
          { label: 'vs Regular Insurance', gain: `+${plan.growthLabel}`, color: 'var(--primary)' },
        ].map(c => (
          <div key={c.label} style={{
            background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '10px 12px',
          }}>
            <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 3 }}>{c.label}</p>
            <p style={{ fontSize: 15, fontWeight: 800, color: c.color }}>{c.gain} extra</p>
          </div>
        ))}
      </div>
      <div style={{
        background: 'rgba(0,200,83,0.07)', border: '1px solid rgba(0,200,83,0.18)',
        borderRadius: 10, padding: '10px 14px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>Blockchain Yield Bonus (est. 1Y)</p>
          <p style={{ fontSize: 16, fontWeight: 800, color: 'var(--green)' }}>
            +₹{projectedGain.toLocaleString('en-IN')}
          </p>
        </div>
        <span style={{ fontSize: 28 }}>⛓️</span>
      </div>
    </div>
  );
}

export default function InsuranceDashboard() {
  const [freq, setFreq] = useState('monthly');
  const [selectedPlanId, setSelectedPlanId] = useState('gold');
  const [autoPay, setAutoPay] = useState(true);
  const [visible, setVisible] = useState(false);

  const miniCharts = useRef(
    PLANS.reduce((acc, p) => {
      acc[p.id] = generateMiniChart(p.cover, p.growthRate);
      return acc;
    }, {})
  );

  useEffect(() => { setTimeout(() => setVisible(true), 80); }, []);

  const selectedPlan = PLANS.find(p => p.id === selectedPlanId);
  const freqObj = FREQUENCIES.find(f => f.id === freq);

  return (
    <div style={{
      padding: '16px 16px calc(var(--nav-height) + 24px)',
      opacity: visible ? 1 : 0,
      transform: visible ? 'none' : 'translateY(10px)',
      transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        <div style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10,
              background: 'var(--primary-gradient)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18,
            }}>🛡️</div>
            <div>
              <h1 style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.2 }}>Insurance Plans</h1>
              <p style={{ fontSize: 11, color: 'var(--primary)', fontWeight: 600 }}>
                Your health is a growing digital asset
              </p>
            </div>
          </div>
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
          borderRadius: 20, padding: '16px 18px', marginBottom: 20,
        }}>
          <div style={{
            display: 'flex', flexWrap: 'wrap',
            gap: 16, alignItems: 'center', justifyContent: 'space-between',
          }}>
            <div>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>
                Payment Frequency
              </p>
              <FrequencyToggle value={freq} onChange={setFreq} />
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {FREQUENCIES.map(f => (
                <div key={f.id} style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  background: freq === f.id ? 'rgba(0,200,83,0.08)' : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${freq === f.id ? 'rgba(0,200,83,0.25)' : 'var(--border)'}`,
                  borderRadius: 10, padding: '7px 12px',
                  transition: 'all 0.2s ease',
                }}>
                  <span style={{ fontSize: 14 }}>{f.icon}</span>
                  <div>
                    <p style={{ fontSize: 11, fontWeight: 700, color: freq === f.id ? 'var(--green)' : 'var(--text-secondary)' }}>
                      {f.bonusLabel}
                    </p>
                    <p style={{ fontSize: 9, color: 'var(--text-muted)' }}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {selectedPlan && (
            <div style={{
              marginTop: 14, paddingTop: 14,
              borderTop: '1px solid var(--border)',
              display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center',
            }}>
              <div>
                <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 2 }}>
                  {selectedPlan.name} · {selectedPlan.coverLabel} Cover
                </p>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                  <span style={{ fontSize: 28, fontWeight: 900, letterSpacing: '-1px' }}>
                    <AnimatedNum value={selectedPlan.premiums[freq]} prefix="₹" />
                  </span>
                  <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>/ {freq}</span>
                </div>
              </div>
              <div style={{ height: 40, width: 1, background: 'var(--border)' }} />
              <div>
                <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 2 }}>Token Bonus</p>
                <p style={{ fontSize: 16, fontWeight: 800, color: 'var(--green)' }}>
                  +{freqObj.bonus}% {freqObj.bonusLabel}
                </p>
              </div>
              <div style={{ height: 40, width: 1, background: 'var(--border)' }} />
              <div>
                <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 2 }}>Annual Equivalent</p>
                <p style={{ fontSize: 15, fontWeight: 700 }}>
                  <AnimatedNum value={
                    freq === 'daily' ? selectedPlan.premiums.daily * 365
                    : freq === 'weekly' ? selectedPlan.premiums.weekly * 52
                    : selectedPlan.premiums.monthly * 12
                  } prefix="₹" /> / yr
                </p>
              </div>
            </div>
          )}
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 14,
          marginBottom: 20,
        }}>
          {PLANS.map(plan => (
            <PlanCard
              key={plan.id}
              plan={plan}
              freq={freq}
              selected={selectedPlanId === plan.id}
              onSelect={setSelectedPlanId}
              miniData={miniCharts.current[plan.id]}
            />
          ))}
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: 14,
          marginBottom: 20,
        }}>
          <AutoPaySection
            freq={freq}
            plan={selectedPlan}
            autoPay={autoPay}
            onToggle={setAutoPay}
          />
          <GrowthComparison plan={selectedPlan} freq={freq} />
        </div>

        <PremiumStreakTimeline freq={freq} />

        <div style={{ marginTop: 20 }}>
          <StreakCalendar freq={freq} />
        </div>

        <div style={{ marginTop: 14 }}>
          <PremiumBreakdownDrawer plan={selectedPlan} freq={freq} />
        </div>
      </div>
    </div>
  );
}
