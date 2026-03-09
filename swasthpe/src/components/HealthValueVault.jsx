import { useState, useEffect, useRef } from 'react';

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
      setVal(from + (target - from) * e);
      if (p < 1) rafRef.current = requestAnimationFrame(tick);
      else { setVal(target); prevRef.current = target; }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration]);
  return val;
}

function AnimatedNum({ value, prefix = '', suffix = '', decimals = 0 }) {
  const v = useAnimatedValue(value, 600);
  const display = decimals
    ? v.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    : Math.round(v).toLocaleString('en-IN');
  return <span style={{ fontVariantNumeric: 'tabular-nums' }}>{prefix}{display}{suffix}</span>;
}

const PERIODS = ['1D', '1W', '1M', '1Y', 'All'];

function generateCoverageData(points, base, rate) {
  const data = [];
  let v = base;
  const trend = (base * (1 + rate) - base) / points;
  for (let i = 0; i < points; i++) {
    v += trend + (Math.random() - 0.43) * base * 0.018;
    data.push(Math.max(base * 0.94, v));
  }
  data[data.length - 1] = base * (1 + rate);
  return data;
}

const DATA_MAP = {
  '1D': generateCoverageData(24,  490000, 0.004),
  '1W': generateCoverageData(28,  482000, 0.016),
  '1M': generateCoverageData(30,  460000, 0.052),
  '1Y': generateCoverageData(52,  420000, 0.18),
  'All': generateCoverageData(60, 380000, 0.31),
};

function CoverageChart({ period }) {
  const data = DATA_MAP[period];
  const [drawn, setDrawn] = useState(false);
  const [tooltip, setTooltip] = useState(null);

  useEffect(() => {
    setDrawn(false);
    const t = setTimeout(() => setDrawn(true), 80);
    return () => clearTimeout(t);
  }, [period]);

  const W = 600, H = 160;
  const min = Math.min(...data), max = Math.max(...data), range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * W;
    const y = 8 + (1 - (v - min) / range) * (H - 20);
    return { x, y, v };
  });
  const polyline = pts.map(p => `${p.x},${p.y}`).join(' ');
  const area = `M 0,${H} L ${pts.map(p => `${p.x},${p.y}`).join(' L ')} L ${W},${H} Z`;
  const last = pts[pts.length - 1];

  const pct = ((data[data.length - 1] - data[0]) / data[0] * 100).toFixed(1);
  const isPos = pct >= 0;

  return (
    <div style={{ position: 'relative' }}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        style={{ width: '100%', height: 160, cursor: 'crosshair' }}
        onMouseMove={e => {
          const rect = e.currentTarget.getBoundingClientRect();
          const rx = ((e.clientX - rect.left) / rect.width) * W;
          const idx = Math.min(pts.length - 1, Math.max(0, Math.round((rx / W) * (pts.length - 1))));
          setTooltip({ x: e.clientX - rect.left, idx, pt: pts[idx] });
        }}
        onMouseLeave={() => setTooltip(null)}
      >
        <defs>
          <linearGradient id="hvv_area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E10600" stopOpacity="0.22"/>
            <stop offset="100%" stopColor="#E10600" stopOpacity="0"/>
          </linearGradient>
          <filter id="hvv_glow">
            <feGaussianBlur stdDeviation="2" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <linearGradient id="hvv_line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E10600"/>
            <stop offset="100%" stopColor="#FF4D6D"/>
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map(r => (
          <line key={r} x1="0" y1={H * r} x2={W} y2={H * r}
            stroke="rgba(255,255,255,0.045)" strokeWidth="1"/>
        ))}
        {drawn && <path d={area} fill="url(#hvv_area)"/>}
        <polyline points={polyline} fill="none"
          stroke="url(#hvv_line)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
          filter="url(#hvv_glow)"
          style={drawn ? {} : { strokeDasharray: 2000, strokeDashoffset: 2000, animation: 'none' }}
        />
        {drawn && (
          <>
            <circle cx={last.x} cy={last.y} r="6"
              fill="#FF4D6D" stroke="#0E0E0E" strokeWidth="2"
              style={{ animation: 'pulse-glow 1.5s ease-in-out infinite' }}
            />
            <circle cx={last.x} cy={last.y} r="12"
              fill="rgba(255,77,109,0.15)"
            />
          </>
        )}
        {tooltip && (
          <line x1={tooltip.pt.x} y1="0" x2={tooltip.pt.x} y2={H}
            stroke="rgba(255,255,255,0.15)" strokeWidth="1" strokeDasharray="4 3"/>
        )}
      </svg>
      {tooltip && (
        <div style={{
          position: 'absolute',
          left: Math.min(tooltip.x + 10, 220),
          top: 10,
          background: 'rgba(21,21,21,0.96)',
          border: '1px solid rgba(225,6,0,0.4)',
          borderRadius: 10, padding: '8px 12px',
          fontSize: 11, pointerEvents: 'none',
          backdropFilter: 'blur(8px)',
          zIndex: 10,
        }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: 2 }}>Coverage Growth</p>
          <p style={{ fontWeight: 800, fontSize: 14, color: 'white' }}>
            ₹{Math.round(tooltip.pt.v).toLocaleString('en-IN')}
          </p>
          <p style={{ color: 'var(--green)', fontWeight: 600 }}>
            {period} · Point {tooltip.idx + 1}
          </p>
        </div>
      )}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginTop: 6, paddingTop: 6, borderTop: '1px solid var(--border)',
      }}>
        <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
          Base: ₹{Math.round(data[0]).toLocaleString('en-IN')}
        </span>
        <span style={{
          fontSize: 12, fontWeight: 700,
          color: isPos ? 'var(--green)' : 'var(--critical)',
        }}>
          {isPos ? '▲' : '▼'} {Math.abs(pct)}% Health Rewards Earned
        </span>
      </div>
    </div>
  );
}

function ProtectionMultiplier() {
  const [animate, setAnimate] = useState(false);
  useEffect(() => { setTimeout(() => setAnimate(true), 300); }, []);

  const base = 500000;
  const multiplier = 1.18;
  const effective = Math.round(base * multiplier);
  const pct = (multiplier - 1) * 100;
  const drivers = [
    { label: 'Health Score (78/100)', contribution: 8, icon: '⭐' },
    { label: 'Consistent Premium (8 wks)', contribution: 5, icon: '💰' },
    { label: 'Zero Claims (11 months)', contribution: 3, icon: '🛡️' },
    { label: 'Referral Bonus', contribution: 1, icon: '👥' },
    { label: 'Staking Duration (90 days)', contribution: 1, icon: '⏳' },
  ];

  return (
    <div style={{
      background: 'linear-gradient(145deg, rgba(225,6,0,0.1) 0%, rgba(21,21,21,0.97) 100%)',
      border: '1px solid rgba(225,6,0,0.2)',
      borderRadius: 20, padding: 20,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 2 }}>Protection Multiplier</p>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span style={{ fontSize: 36, fontWeight: 900, color: 'var(--green)', lineHeight: 1 }}>
              <AnimatedNum value={multiplier} decimals={2} suffix="×" />
            </span>
            <span style={{
              fontSize: 11, fontWeight: 700, color: 'var(--green)',
              background: 'rgba(0,200,83,0.12)', borderRadius: 6, padding: '2px 7px', border: '1px solid rgba(0,200,83,0.25)',
            }}>+{pct}% BOOST</span>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>Effective Coverage</p>
          <p style={{ fontSize: 20, fontWeight: 900, color: 'white' }}>
            ₹<AnimatedNum value={effective} />
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
        {[
          { label: 'Base Coverage', value: `₹${(base / 100000).toFixed(0)}L`, color: 'var(--text-secondary)' },
          { label: 'Multiplier', value: `${multiplier}×`, color: 'var(--primary)' },
          { label: 'Effective Coverage', value: `₹${(effective / 100000).toFixed(2)}L`, color: 'var(--green)' },
        ].map(s => (
          <div key={s.label} style={{
            flex: 1, background: 'rgba(255,255,255,0.04)', borderRadius: 12, padding: '10px 10px',
            textAlign: 'center',
          }}>
            <p style={{ fontSize: 9, color: 'var(--text-muted)', marginBottom: 3 }}>{s.label}</p>
            <p style={{ fontSize: 15, fontWeight: 800, color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10, fontWeight: 600 }}>
        Multiplier Drivers
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        {drivers.map(d => (
          <div key={d.label} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <span style={{ fontSize: 14, flexShrink: 0 }}>{d.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{d.label}</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--green)' }}>+{d.contribution}%</span>
              </div>
              <div style={{ height: 4, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  width: animate ? `${(d.contribution / pct) * 100}%` : '0%',
                  background: 'linear-gradient(90deg, var(--green), #00C853aa)',
                  borderRadius: 3,
                  transition: 'width 1.1s cubic-bezier(0.4,0,0.2,1)',
                }}/>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EmergencyReserve() {
  const [requested, setRequested] = useState(false);
  const total = 25000;
  const used = 8500;
  const available = total - used;
  const pct = (used / total) * 100;

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
      borderRadius: 20, padding: 20,
    }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 14 }}>
        <div style={{
          width: 42, height: 42, borderRadius: 12,
          background: 'rgba(255,23,68,0.12)', border: '1px solid rgba(255,23,68,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0,
        }}>🚨</div>
        <div>
          <p style={{ fontSize: 15, fontWeight: 800 }}>Emergency Reserve Buffer</p>
          <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>Instant payout · Claim bridge · Air ambulance advance</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        {[
          { label: 'Total Reserve', value: `₹${total.toLocaleString('en-IN')}`, color: 'white' },
          { label: 'Used', value: `₹${used.toLocaleString('en-IN')}`, color: 'var(--amber)' },
          { label: 'Available Now', value: `₹${available.toLocaleString('en-IN')}`, color: 'var(--green)' },
        ].map(s => (
          <div key={s.label} style={{
            flex: 1, background: 'var(--bg-main)', borderRadius: 12, padding: '10px 8px', textAlign: 'center',
          }}>
            <p style={{ fontSize: 9, color: 'var(--text-muted)', marginBottom: 3 }}>{s.label}</p>
            <p style={{ fontSize: 14, fontWeight: 800, color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Reserve utilization</span>
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--amber)' }}>{pct.toFixed(0)}% used</span>
        </div>
        <div style={{ height: 6, background: 'var(--border)', borderRadius: 4, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${pct}%`,
            background: 'linear-gradient(90deg, var(--amber), #FFB300aa)',
            borderRadius: 4, transition: 'width 1s ease',
          }}/>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        {[
          { label: '⚡ Quick Payout', color: 'var(--primary-gradient)' },
          { label: '🏥 Claim Advance', color: undefined },
        ].map(b => (
          <button
            key={b.label}
            onClick={() => setRequested(true)}
            style={{
              flex: 1, minHeight: 40, borderRadius: 'var(--radius-full)',
              background: b.color || 'rgba(255,255,255,0.06)',
              border: `1px solid ${b.color ? 'transparent' : 'var(--border)'}`,
              color: b.color ? 'white' : 'var(--text-secondary)',
              fontSize: 12, fontWeight: 600, cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >{b.label}</button>
        ))}
      </div>
      {requested && (
        <div style={{
          marginTop: 10, background: 'rgba(0,200,83,0.08)',
          border: '1px solid rgba(0,200,83,0.25)', borderRadius: 10,
          padding: '8px 12px', fontSize: 12, color: 'var(--green)', fontWeight: 600,
          animation: 'slide-up 0.3s ease',
        }}>
          ✅ Reserve request submitted · Processing in 2 minutes
        </div>
      )}
    </div>
  );
}

function HealthCircle() {
  const [showCreate, setShowCreate] = useState(false);
  const members = [
    { name: 'Rahul',  score: 78,  contrib: 500, avatar: 'R', color: '#E10600' },
    { name: 'Priya',  score: 85,  contrib: 500, avatar: 'P', color: '#FF4D6D' },
    { name: 'Aryan',  score: 92,  contrib: 200, avatar: 'A', color: '#00C853' },
    { name: 'Suresh', score: 62,  contrib: 300, avatar: 'S', color: '#FFB300' },
  ];
  const pool = members.reduce((a, m) => a + m.contrib, 0);

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
      borderRadius: 20, padding: 20,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <div>
          <p style={{ fontSize: 15, fontWeight: 800 }}>Health Circle</p>
          <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>Community reserve · Group trust pool</p>
        </div>
        <button className="btn-ghost" style={{ fontSize: 11, padding: '6px 12px', minHeight: 34 }}
          onClick={() => setShowCreate(!showCreate)}>
          + Invite
        </button>
      </div>

      <div style={{
        background: 'linear-gradient(135deg, rgba(225,6,0,0.08) 0%, rgba(21,21,21,0.97) 100%)',
        border: '1px solid rgba(225,6,0,0.15)', borderRadius: 14,
        padding: '12px 16px', marginBottom: 14,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>Community Pool</p>
          <p style={{ fontSize: 22, fontWeight: 900, color: 'var(--green)' }}>
            ₹{pool.toLocaleString('en-IN')}
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>Members</p>
          <p style={{ fontSize: 22, fontWeight: 900 }}>{members.length}</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {members.map(m => {
          const scoreColor = m.score >= 85 ? '#00C853' : m.score >= 70 ? '#FFB300' : '#FF4D6D';
          return (
            <div key={m.name} style={{
              display: 'flex', gap: 10, alignItems: 'center',
              background: 'var(--bg-main)', borderRadius: 12, padding: '10px 12px',
            }}>
              <div style={{
                width: 34, height: 34, borderRadius: '50%',
                background: `${m.color}20`, border: `2px solid ${m.color}50`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 800, color: m.color, flexShrink: 0,
              }}>{m.avatar}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{m.name}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--green)' }}>
                    ₹{m.contrib}/mo
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                  <div style={{ height: 3, flex: 1, background: 'var(--border)', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${m.score}%`, background: scoreColor, borderRadius: 2 }}/>
                  </div>
                  <span style={{ fontSize: 9, color: scoreColor, fontWeight: 700, flexShrink: 0 }}>
                    {m.score}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showCreate && (
        <div style={{
          marginTop: 12, background: 'rgba(225,6,0,0.06)', border: '1px solid rgba(225,6,0,0.2)',
          borderRadius: 12, padding: 14, animation: 'slide-up 0.3s ease',
        }}>
          <p style={{ fontSize: 12, fontWeight: 600, marginBottom: 8 }}>Invite to your Health Circle</p>
          <input placeholder="Enter phone / UPI ID" style={{
            width: '100%', padding: '9px 12px', borderRadius: 8,
            background: 'var(--bg-main)', border: '1px solid var(--border)',
            color: 'white', fontSize: 12, marginBottom: 8,
          }}/>
          <button className="btn-primary" style={{ width: '100%', fontSize: 12 }}
            onClick={() => setShowCreate(false)}>
            Send Invite
          </button>
        </div>
      )}
    </div>
  );
}

function ZeroClaimBonus() {
  const monthsClean = 11;
  const total = 12;
  const pct = (monthsClean / total) * 100;

  return (
    <div style={{
      background: 'linear-gradient(145deg, rgba(0,200,83,0.08) 0%, rgba(21,21,21,0.97) 100%)',
      border: '1px solid rgba(0,200,83,0.2)',
      borderRadius: 20, padding: 20,
    }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 16 }}>
        <div style={{
          width: 42, height: 42, borderRadius: 12,
          background: 'rgba(0,200,83,0.12)', border: '1px solid rgba(0,200,83,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0,
        }}>🏆</div>
        <div>
          <p style={{ fontSize: 15, fontWeight: 800 }}>Zero Claim Bonus Accelerator</p>
          <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{monthsClean} months clean · 1 month to unlock</p>
        </div>
      </div>

      <div style={{ marginBottom: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Claim-free progress</span>
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--green)' }}>
            {monthsClean} / {total} months
          </span>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {Array.from({ length: total }, (_, i) => (
            <div key={i} style={{
              flex: 1, height: 8, borderRadius: 4,
              background: i < monthsClean ? 'var(--green)' : 'var(--border)',
              boxShadow: i < monthsClean ? '0 0 4px rgba(0,200,83,0.5)' : 'none',
              transition: `background 0.3s ${i * 0.05}s ease`,
            }}/>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
        {[
          { icon: '🚀', label: 'Multiplier Boost', value: '+0.15×', locked: false },
          { icon: '🪙', label: 'Bonus Coins', value: '+500 SPT', locked: false },
          { icon: '🩺', label: 'Free Checkup', value: '₹2,000', locked: false },
          { icon: '💸', label: 'Premium Reduction', value: '−10%', locked: true },
        ].map(r => (
          <div key={r.label} style={{
            background: 'var(--bg-main)', borderRadius: 12, padding: '10px 12px',
            opacity: r.locked ? 0.45 : 1,
            display: 'flex', gap: 8, alignItems: 'center',
          }}>
            <span style={{ fontSize: 18 }}>{r.icon}</span>
            <div>
              <p style={{ fontSize: 9, color: 'var(--text-muted)' }}>{r.label}</p>
              <p style={{ fontSize: 13, fontWeight: 800, color: r.locked ? 'var(--text-muted)' : 'var(--green)' }}>
                {r.locked ? '🔒 Locked' : r.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        background: 'rgba(255,179,0,0.08)', border: '1px solid rgba(255,179,0,0.2)',
        borderRadius: 10, padding: '10px 14px',
        fontSize: 12, color: 'var(--amber)', fontWeight: 600,
      }}>
        ⚡ 1 more clean month unlocks full bonus + 3D celebration animation
      </div>
    </div>
  );
}

function HealthStabilityIndex() {
  const [animate, setAnimate] = useState(false);
  useEffect(() => { setTimeout(() => setAnimate(true), 400); }, []);
  const index = 73;
  const r = 52, circ = 2 * Math.PI * r;
  const offset = circ * (1 - index / 100);
  const color = index >= 80 ? '#00C853' : index >= 60 ? '#FFB300' : '#FF1744';

  const factors = [
    { label: 'BMI', value: 22.4, score: 90, icon: '⚖️' },
    { label: 'Steps (avg/day)', value: '8,432', score: 84, icon: '👟' },
    { label: 'Heart Rate Trend', value: '68 bpm', score: 88, icon: '❤️' },
    { label: 'Stress Level', value: '28%', score: 72, icon: '🧘' },
    { label: 'Sleep Quality', value: '7.2h', score: 80, icon: '😴' },
  ];

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
      borderRadius: 20, padding: 20,
    }}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
        <div style={{ position: 'relative', width: 120, height: 120, flexShrink: 0 }}>
          <svg width="120" height="120" viewBox="0 0 120 120" style={{ transform: 'rotate(-90deg)' }}>
            <defs>
              <linearGradient id="hsi_g" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={color}/>
                <stop offset="100%" stopColor={color + 'aa'}/>
              </linearGradient>
            </defs>
            <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="9"/>
            <circle cx="60" cy="60" r={r} fill="none" stroke="url(#hsi_g)" strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={animate ? offset : circ}
              style={{ transition: 'stroke-dashoffset 1.6s cubic-bezier(0.4,0,0.2,1)' }}
            />
          </svg>
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontSize: 28, fontWeight: 900, color, lineHeight: 1 }}>{index}</span>
            <span style={{ fontSize: 9, color: 'var(--text-muted)', fontWeight: 600 }}>/ 100</span>
          </div>
        </div>
        <div style={{ flex: 1, minWidth: 140 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <p style={{ fontSize: 16, fontWeight: 800 }}>Health Stability Index™</p>
          </div>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 10 }}>
            AI-calculated proprietary score — drives your coverage growth rate
          </p>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: `${color}15`, border: `1px solid ${color}35`,
            borderRadius: 8, padding: '5px 10px',
          }}>
            <span style={{ fontSize: 12, fontWeight: 700, color }}>
              {index >= 80 ? 'Excellent' : index >= 60 ? 'Good' : 'Needs Work'} · Growth: +{(index * 0.003).toFixed(2)}× mo
            </span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        {factors.map(f => (
          <div key={f.label} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ fontSize: 14, width: 22, textAlign: 'center', flexShrink: 0 }}>{f.icon}</span>
            <span style={{ fontSize: 11, color: 'var(--text-secondary)', width: 130, flexShrink: 0 }}>{f.label}</span>
            <div style={{ flex: 1, height: 5, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
              <div style={{
                height: '100%',
                width: animate ? `${f.score}%` : '0%',
                background: f.score >= 80 ? 'var(--green)' : f.score >= 65 ? '#FFB300' : '#FF4D6D',
                borderRadius: 3,
                transition: 'width 1s cubic-bezier(0.4,0,0.2,1)',
              }}/>
            </div>
            <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', width: 32, textAlign: 'right', flexShrink: 0 }}>
              {f.score}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PreventiveCareWallet() {
  const [selected, setSelected] = useState(null);
  const balance = 3200;
  const items = [
    { id: 'checkup',   label: 'Annual Health Checkup',  cost: 1800, icon: '🩺',  coins: 200 },
    { id: 'vaccine',   label: 'Flu Vaccination',         cost: 400,  icon: '💉',  coins: 50  },
    { id: 'mental',    label: 'Mental Health Session',   cost: 800,  icon: '🧠',  coins: 100 },
    { id: 'nutrition', label: 'Nutrition Consultation',  cost: 600,  icon: '🥗',  coins: 80  },
    { id: 'dental',    label: 'Dental Check',            cost: 500,  icon: '🦷',  coins: 60  },
  ];

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
      borderRadius: 20, padding: 20,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <div>
          <p style={{ fontSize: 15, fontWeight: 800 }}>Preventive Care Wallet</p>
          <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>
            Spend coins + premium bonus on preventive health
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>Wallet Balance</p>
          <p style={{ fontSize: 18, fontWeight: 900, color: 'var(--amber)' }}>
            ₹{balance.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {items.map(item => (
          <div
            key={item.id}
            onClick={() => setSelected(selected === item.id ? null : item.id)}
            style={{
              background: selected === item.id ? 'rgba(225,6,0,0.07)' : 'var(--bg-main)',
              border: `1px solid ${selected === item.id ? 'rgba(225,6,0,0.3)' : 'var(--border)'}`,
              borderRadius: 14, padding: '12px 14px',
              cursor: 'pointer', transition: 'all 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <span style={{ fontSize: 20, flexShrink: 0 }}>{item.icon}</span>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13, fontWeight: 600 }}>{item.label}</p>
                <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                  Earn +{item.coins} SPT after completion
                </p>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <p style={{ fontSize: 14, fontWeight: 800 }}>₹{item.cost}</p>
                <p style={{
                  fontSize: 9, fontWeight: 600,
                  color: balance >= item.cost ? 'var(--green)' : 'var(--critical)',
                }}>
                  {balance >= item.cost ? '✓ Covered' : 'Insufficient'}
                </p>
              </div>
            </div>
            {selected === item.id && (
              <div style={{ marginTop: 10, animation: 'slide-up 0.2s ease' }}>
                <button className="btn-primary" style={{ width: '100%', fontSize: 12 }}>
                  Book Now · Pay ₹{item.cost} from wallet
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function TravelProtection() {
  const [active, setActive] = useState(false);
  return (
    <div style={{
      background: 'linear-gradient(145deg, rgba(56,189,248,0.07) 0%, rgba(21,21,21,0.97) 100%)',
      border: '1px solid rgba(56,189,248,0.2)',
      borderRadius: 20, padding: 20,
    }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 14 }}>
        <div style={{
          width: 42, height: 42, borderRadius: 12, flexShrink: 0,
          background: 'rgba(56,189,248,0.12)', border: '1px solid rgba(56,189,248,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
        }}>✈️</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ fontSize: 15, fontWeight: 800 }}>Health + Travel Protection</p>
            <div
              onClick={() => setActive(!active)}
              style={{
                width: 46, height: 26, borderRadius: 13, cursor: 'pointer', position: 'relative',
                background: active ? 'var(--primary-gradient)' : 'rgba(255,255,255,0.1)',
                border: `1px solid ${active ? 'var(--primary)' : 'var(--border)'}`,
                transition: 'all 0.25s ease',
                boxShadow: active ? '0 0 8px rgba(225,6,0,0.35)' : 'none',
                flexShrink: 0,
              }}
            >
              <div style={{
                width: 18, height: 18, borderRadius: '50%', background: 'white',
                position: 'absolute', top: 3, left: active ? 23 : 3,
                transition: 'left 0.25s cubic-bezier(0.4,0,0.2,1)',
                boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
              }}/>
            </div>
          </div>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
            Emergency cover for NRIs · Frequent travelers · Business class
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
        {[
          { icon: '🌏', label: 'Global Coverage', value: '150+ countries' },
          { icon: '🚁', label: 'Air Ambulance', value: 'Included' },
          { icon: '🏥', label: 'Medical Evacuation', value: 'Up to ₹50L' },
          { icon: '💊', label: 'Emergency Meds', value: 'Reimbursable' },
        ].map(f => (
          <div key={f.label} style={{
            background: 'var(--bg-main)', borderRadius: 12, padding: '10px 12px',
            display: 'flex', gap: 8, alignItems: 'center',
            opacity: active ? 1 : 0.5, transition: 'opacity 0.3s ease',
          }}>
            <span style={{ fontSize: 16, flexShrink: 0 }}>{f.icon}</span>
            <div>
              <p style={{ fontSize: 9, color: 'var(--text-muted)' }}>{f.label}</p>
              <p style={{ fontSize: 12, fontWeight: 700, color: '#38BDF8' }}>{f.value}</p>
            </div>
          </div>
        ))}
      </div>

      {active ? (
        <div style={{
          background: 'rgba(0,200,83,0.07)', border: '1px solid rgba(0,200,83,0.2)',
          borderRadius: 10, padding: '10px 14px', fontSize: 12, color: 'var(--green)', fontWeight: 600,
          animation: 'slide-up 0.3s ease',
        }}>
          ✅ Travel Protection Active · +₹299/month added to premium
        </div>
      ) : (
        <button className="btn-primary" style={{ width: '100%', fontSize: 12 }}
          onClick={() => setActive(true)}>
          Activate Travel Rider · ₹299/mo
        </button>
      )}
    </div>
  );
}

function InstantClaimAdvance() {
  const [requested, setRequested] = useState(false);
  return (
    <div style={{
      background: 'linear-gradient(145deg, rgba(255,23,68,0.07) 0%, rgba(21,21,21,0.97) 100%)',
      border: '1px solid rgba(255,23,68,0.2)',
      borderRadius: 20, padding: 20,
    }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 12 }}>
        <div style={{
          width: 42, height: 42, borderRadius: 12, flexShrink: 0,
          background: 'rgba(255,23,68,0.12)', border: '1px solid rgba(255,23,68,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
        }}>🏥</div>
        <div>
          <p style={{ fontSize: 15, fontWeight: 800 }}>Instant Claim Advance</p>
          <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>
            Hospitalised? Get partial payout instantly
          </p>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        {[
          { label: 'Auto Approves', value: '50% advance', color: 'var(--green)' },
          { label: 'Release Time', value: '< 2 hours', color: '#38BDF8' },
          { label: 'No Paperwork', value: 'AI verified', color: 'var(--amber)' },
        ].map(s => (
          <div key={s.label} style={{
            flex: 1, background: 'var(--bg-main)', borderRadius: 12, padding: '10px 8px', textAlign: 'center',
          }}>
            <p style={{ fontSize: 9, color: 'var(--text-muted)', marginBottom: 3 }}>{s.label}</p>
            <p style={{ fontSize: 12, fontWeight: 800, color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>
      {!requested ? (
        <button className="btn-primary" style={{ width: '100%', fontSize: 12 }}
          onClick={() => setRequested(true)}>
          🏥 Request Claim Advance
        </button>
      ) : (
        <div style={{
          background: 'rgba(0,200,83,0.08)', border: '1px solid rgba(0,200,83,0.25)',
          borderRadius: 10, padding: '10px 14px',
          fontSize: 12, color: 'var(--green)', fontWeight: 600,
          animation: 'slide-up 0.3s ease',
        }}>
          ✅ Advance request submitted · ₹18,500 being processed
        </div>
      )}
    </div>
  );
}

function CoverageHealthMeter() {
  const score = 78;
  const level = score >= 80 ? 'strong' : score >= 60 ? 'moderate' : 'attention';
  const config = {
    strong:    { label: '🟢 Strong Coverage',    color: 'var(--green)',   bg: 'rgba(0,200,83,0.08)',    border: 'rgba(0,200,83,0.25)',    desc: 'Premium consistent · Health score excellent · Zero missed payments' },
    moderate:  { label: '🟡 Moderate Coverage',  color: 'var(--amber)',   bg: 'rgba(255,179,0,0.08)',   border: 'rgba(255,179,0,0.25)',   desc: 'Improve health score to boost coverage · 1 missed payment' },
    attention: { label: '🔴 Needs Attention',    color: 'var(--critical)',bg: 'rgba(255,23,68,0.08)',   border: 'rgba(255,23,68,0.25)',   desc: 'Multiple missed payments · Health score below 60' },
  }[level];

  return (
    <div style={{
      background: config.bg, border: `1px solid ${config.border}`,
      borderRadius: 14, padding: '12px 16px',
      display: 'flex', gap: 12, alignItems: 'center',
    }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, fontWeight: 800, color: config.color, marginBottom: 3 }}>{config.label}</p>
        <div style={{ height: 5, background: 'var(--border)', borderRadius: 3, overflow: 'hidden', marginBottom: 5 }}>
          <div style={{
            height: '100%', width: `${score}%`,
            background: config.color, borderRadius: 3,
            transition: 'width 1s ease',
            boxShadow: `0 0 6px ${config.color}66`,
          }}/>
        </div>
        <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>{config.desc}</p>
      </div>
      <div style={{ textAlign: 'right', flexShrink: 0 }}>
        <p style={{ fontSize: 22, fontWeight: 900, color: config.color, lineHeight: 1 }}>{score}</p>
        <p style={{ fontSize: 9, color: 'var(--text-muted)' }}>/ 100</p>
      </div>
    </div>
  );
}

function MarketSentiment() {
  const pct = 82;
  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
      borderRadius: 16, padding: '14px 16px',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div>
          <p style={{ fontSize: 13, fontWeight: 700 }}>📊 Community Growth Trend</p>
          <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>Based on {(124800).toLocaleString('en-IN')} SwasthPe members</p>
        </div>
        <span style={{
          fontSize: 11, fontWeight: 800, color: 'var(--green)',
          background: 'rgba(0,200,83,0.12)', borderRadius: 8, padding: '3px 9px',
          border: '1px solid rgba(0,200,83,0.2)',
        }}>▲ BULLISH</span>
      </div>
      <div style={{ display: 'flex', gap: 16, marginBottom: 10 }}>
        {[
          { label: 'Improved coverage', pct: 82, color: 'var(--green)' },
          { label: 'Increased premium', pct: 67, color: 'var(--amber)' },
          { label: 'Higher score',      pct: 74, color: '#38BDF8' },
        ].map(s => (
          <div key={s.label} style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontSize: 9, color: 'var(--text-muted)' }}>{s.label}</span>
              <span style={{ fontSize: 9, fontWeight: 700, color: s.color }}>{s.pct}%</span>
            </div>
            <div style={{ height: 4, background: 'var(--border)', borderRadius: 2, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${s.pct}%`, background: s.color, borderRadius: 2, transition: 'width 1s ease' }}/>
            </div>
          </div>
        ))}
      </div>
      <p style={{ fontSize: 11, color: 'var(--green)', fontWeight: 600 }}>
        ✨ {pct}% of users improved coverage this month · You're in the top tier
      </p>
    </div>
  );
}

function WhatIfSlider() {
  const [targetScore, setTargetScore] = useState(78);
  const base = 500000;
  const multiplier = 1 + (targetScore / 100) * 0.4;
  const projected = Math.round(base * multiplier);

  return (
    <div style={{
      background: 'linear-gradient(145deg, rgba(56,189,248,0.07) 0%, rgba(21,21,21,0.97) 100%)',
      border: '1px solid rgba(56,189,248,0.2)',
      borderRadius: 20, padding: 20,
    }}>
      <p style={{ fontSize: 15, fontWeight: 800, marginBottom: 3 }}>🎯 "What If" Projection Simulator</p>
      <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 16 }}>
        Slide to simulate your coverage growth at any health score
      </p>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          If health score = <strong style={{ color: '#38BDF8' }}>{targetScore}</strong>
        </span>
        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--green)' }}>
          Multiplier: {multiplier.toFixed(2)}×
        </span>
      </div>
      <input type="range" min={40} max={100} step={1} value={targetScore}
        onChange={e => setTargetScore(Number(e.target.value))}
        style={{
          width: '100%', height: 6, borderRadius: 4,
          appearance: 'none', WebkitAppearance: 'none',
          background: `linear-gradient(to right, #38BDF8 ${((targetScore - 40) / 60) * 100}%, rgba(255,255,255,0.1) 0)`,
          marginBottom: 16, cursor: 'pointer',
        }}
      />
      <div style={{ display: 'flex', gap: 10 }}>
        {[
          { label: 'Base Coverage', value: `₹${(base/100000).toFixed(0)}L`, color: 'var(--text-secondary)' },
          { label: 'Projected Coverage', value: `₹${(projected/100000).toFixed(2)}L`, color: 'var(--green)' },
          { label: 'Growth', value: `+₹${((projected-base)/100000).toFixed(2)}L`, color: '#38BDF8' },
        ].map(s => (
          <div key={s.label} style={{
            flex: 1, background: 'rgba(255,255,255,0.04)', borderRadius: 12, padding: '10px 8px', textAlign: 'center',
          }}>
            <p style={{ fontSize: 9, color: 'var(--text-muted)', marginBottom: 3 }}>{s.label}</p>
            <p style={{ fontSize: 14, fontWeight: 800, color: s.color, transition: 'all 0.3s ease' }}>{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const TABS = [
  { id: 'overview',   label: '📊 Overview' },
  { id: 'reserve',    label: '🚨 Reserve' },
  { id: 'circle',     label: '👥 Health Circle' },
  { id: 'preventive', label: '🩺 Preventive' },
];

export default function HealthValueVault() {
  const [period, setPeriod] = useState('1Y');
  const [tab, setTab] = useState('overview');
  const currentValue = 590000;
  const baseValue = 500000;
  const growth = ((currentValue - baseValue) / baseValue * 100).toFixed(1);

  return (
    <div style={{ padding: '16px 16px calc(var(--nav-height) + 24px)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        <div style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 2 }}>
            <h1 style={{ fontSize: 20, fontWeight: 900 }}>Health Value Vault™</h1>
            <span style={{
              fontSize: 9, fontWeight: 800, letterSpacing: '0.8px',
              background: 'var(--primary-gradient)', color: 'white',
              borderRadius: 6, padding: '3px 7px',
            }}>GROWTH ENGINE</span>
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
            Health-backed value accumulation · Not an investment — a Protection Growth Reserve
          </p>
        </div>

        <div style={{
          background: 'linear-gradient(135deg, rgba(225,6,0,0.12) 0%, rgba(21,21,21,0.96) 60%)',
          border: '1px solid rgba(225,6,0,0.22)',
          borderRadius: 22, padding: 20, marginBottom: 16,
        }}>
          <div style={{ display: 'flex', gap: 12, marginBottom: 14, flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 140px' }}>
              <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 3 }}>Coverage Growth</p>
              <p style={{ fontSize: 28, fontWeight: 900, lineHeight: 1, letterSpacing: '-1px' }}>
                ₹<AnimatedNum value={currentValue} />
              </p>
              <div style={{ display: 'flex', gap: 6, marginTop: 5 }}>
                <span style={{
                  fontSize: 11, fontWeight: 700, color: 'var(--green)',
                  background: 'rgba(0,200,83,0.12)', borderRadius: 6, padding: '2px 8px',
                  border: '1px solid rgba(0,200,83,0.2)',
                }}>▲ {growth}% Health Rewards</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, flex: '1 1 200px', flexWrap: 'wrap' }}>
              {[
                { label: 'Protection Multiplier', value: '1.18×', color: 'var(--primary)' },
                { label: 'Stability Index', value: '73 / 100', color: 'var(--amber)' },
                { label: 'SPT Coins', value: '12,480 SPT', color: '#a78bfa' },
              ].map(s => (
                <div key={s.label} style={{
                  flex: '1 1 90px',
                  background: 'rgba(255,255,255,0.04)', borderRadius: 14, padding: '10px 12px',
                }}>
                  <p style={{ fontSize: 9, color: 'var(--text-muted)', marginBottom: 3 }}>{s.label}</p>
                  <p style={{ fontSize: 15, fontWeight: 800, color: s.color }}>{s.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 5, marginBottom: 12 }}>
            {PERIODS.map(p => (
              <button key={p} onClick={() => setPeriod(p)} style={{
                padding: '4px 10px', borderRadius: 8,
                background: period === p ? 'var(--primary-gradient)' : 'rgba(255,255,255,0.06)',
                border: `1px solid ${period === p ? 'transparent' : 'var(--border)'}`,
                color: period === p ? 'white' : 'var(--text-muted)',
                fontSize: 11, fontWeight: 600, cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}>{p}</button>
            ))}
          </div>

          <CoverageChart period={period} />

          <CoverageHealthMeter />
        </div>

        <div style={{ display: 'flex', gap: 6, marginBottom: 16, overflowX: 'auto', scrollbarWidth: 'none' }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: '1 1 auto', minWidth: 'max-content', padding: '9px 14px',
              borderRadius: 'var(--radius-md)',
              background: tab === t.id ? 'var(--primary-gradient)' : 'var(--bg-card)',
              border: `1px solid ${tab === t.id ? 'transparent' : 'var(--border)'}`,
              color: tab === t.id ? 'white' : 'var(--text-secondary)',
              fontSize: 12, fontWeight: 600, cursor: 'pointer',
              transition: 'all 0.2s ease', whiteSpace: 'nowrap',
            }}>{t.label}</button>
          ))}
        </div>

        {tab === 'overview' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <ProtectionMultiplier />
            <MarketSentiment />
            <WhatIfSlider />
            <HealthStabilityIndex />
            <ZeroClaimBonus />
          </div>
        )}

        {tab === 'reserve' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <EmergencyReserve />
            <InstantClaimAdvance />
            <TravelProtection />
          </div>
        )}

        {tab === 'circle' && (
          <HealthCircle />
        )}

        {tab === 'preventive' && (
          <PreventiveCareWallet />
        )}

      </div>
    </div>
  );
}
