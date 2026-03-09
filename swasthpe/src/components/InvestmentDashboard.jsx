import { useState, useEffect, useRef } from 'react';

const generateData = (points = 30, base = 100) => {
  const data = [];
  let val = base;
  for (let i = 0; i < points; i++) {
    val += (Math.random() - 0.42) * 12;
    data.push(Math.max(50, val));
  }
  return data;
};

const portfolioData = generateData(30, 100);
const maxVal = Math.max(...portfolioData);
const minVal = Math.min(...portfolioData);

function MiniGraph({ data, color = '#E10600', height = 140 }) {
  const [drawn, setDrawn] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setDrawn(true), 200);
    return () => clearTimeout(t);
  }, []);

  const w = 600, h = height;
  const pad = 10;
  const range = maxVal - minVal || 1;
  const pts = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * (w - pad * 2);
    const y = h - pad - ((v - minVal) / range) * (h - pad * 2);
    return `${x},${y}`;
  });
  const polyline = pts.join(' ');
  const lastPt = pts[pts.length - 1].split(',');

  const area = `M ${pts[0]} L ${pts.join(' L ')} L ${w - pad},${h} L ${pad},${h} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" style={{ width: '100%', height }} ref={ref}>
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E10600"/>
          <stop offset="100%" stopColor="#FF4D6D"/>
        </linearGradient>
      </defs>
      {drawn && (
        <path d={area} fill="url(#areaGrad)" style={{ transition: 'opacity 0.5s' }} />
      )}
      <polyline
        points={polyline}
        fill="none"
        stroke="url(#lineGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={drawn ? {} : { strokeDasharray: 2000, strokeDashoffset: 0 }}
      />
      {drawn && (
        <circle
          cx={lastPt[0]} cy={lastPt[1]} r="5"
          fill="#FF4D6D" stroke="white" strokeWidth="2"
        />
      )}
    </svg>
  );
}

const assets = [
  { name: 'SPT Token', symbol: 'SPT', val: 12480, change: '+12.4%', pos: true, alloc: 45, icon: '🪙' },
  { name: 'Health Bond', symbol: 'HBD', val: 8200, change: '+5.2%', pos: true, alloc: 30, icon: '📋' },
  { name: 'Pharma Fund', symbol: 'PHF', val: 4100, change: '-1.8%', pos: false, alloc: 15, icon: '💊' },
  { name: 'Life Insurance', symbol: 'LIF', val: 2750, change: '+2.1%', pos: true, alloc: 10, icon: '🛡️' },
];

export default function InvestmentDashboard() {
  const [stakeAmt, setStakeAmt] = useState(500);
  const roi = Math.round(stakeAmt * 0.142 * 12) / 10;

  return (
    <div style={{ padding: '16px 16px calc(var(--nav-height) + 24px)' }}>
      <div style={{
        maxWidth: 1100, margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1fr)',
        gap: 16,
      }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Investment Dashboard</h1>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16 }}>Grow your health wealth</p>

          <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
            {[
              { label: 'Portfolio Value', value: '₹27,530', change: '+₹1,240', pos: true },
              { label: 'Total Tokens', value: '12,480 SPT', change: '+1,480', pos: true },
            ].map((c) => (
              <div key={c.label} className="glass-card" style={{ flex: 1, padding: '14px 16px' }}>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>{c.label}</p>
                <p style={{ fontSize: 18, fontWeight: 800 }}>{c.value}</p>
                <p style={{ fontSize: 12, color: c.pos ? 'var(--green)' : 'var(--critical)', fontWeight: 600, marginTop: 2 }}>
                  {c.pos ? '▲' : '▼'} {c.change} this week
                </p>
              </div>
            ))}
          </div>

          <div className="glass-card" style={{ padding: '16px 12px', marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700 }}>Portfolio Performance</h3>
              <div style={{ display: 'flex', gap: 6 }}>
                {['1W', '1M', '3M', '1Y'].map((p) => (
                  <button key={p} style={{
                    padding: '3px 8px', borderRadius: 'var(--radius-sm)',
                    background: p === '1M' ? 'var(--primary-gradient)' : 'var(--bg-card)',
                    border: 'none', color: p === '1M' ? 'white' : 'var(--text-muted)',
                    fontSize: 11, fontWeight: 600, cursor: 'pointer',
                  }}>{p}</button>
                ))}
              </div>
            </div>
            <MiniGraph data={portfolioData} height={140} />
          </div>
        </div>

        <div className="glass-card" style={{ padding: 16, marginBottom: 14 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Your Assets</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {assets.map((a) => (
              <div key={a.symbol} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 12px', background: 'var(--bg-main)',
                borderRadius: 'var(--radius-sm)',
              }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 'var(--radius-sm)',
                  background: 'var(--primary-glow)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 18, flexShrink: 0,
                }}>{a.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{a.name}</span>
                    <span style={{ fontSize: 13, fontWeight: 700 }}>₹{a.val.toLocaleString('en-IN')}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ flex: 1, height: 4, background: 'var(--border)', borderRadius: 4, marginRight: 8, overflow: 'hidden' }}>
                      <div style={{
                        height: '100%', width: `${a.alloc}%`,
                        background: a.pos ? 'var(--green)' : 'var(--critical)',
                        borderRadius: 4,
                        transition: 'width 1s ease',
                      }} />
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: a.pos ? 'var(--green)' : 'var(--critical)', flexShrink: 0 }}>{a.change}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card" style={{
          padding: 20,
          background: 'linear-gradient(135deg, rgba(225,6,0,0.1) 0%, rgba(21,21,21,0.9) 100%)',
          border: '1px solid rgba(225,6,0,0.2)',
        }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>🪙 Token Staking</h3>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 16 }}>Stake SPT tokens to earn APY rewards</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Amount: <strong style={{ color: 'white' }}>{stakeAmt} SPT</strong></span>
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>APY: <strong style={{ color: 'var(--green)' }}>14.2%</strong></span>
          </div>
          <input
            type="range" min={100} max={5000} step={100}
            value={stakeAmt} onChange={(e) => setStakeAmt(Number(e.target.value))}
            style={{
              width: '100%', height: 6, borderRadius: 4,
              appearance: 'none', WebkitAppearance: 'none',
              background: `linear-gradient(to right, #E10600 ${(stakeAmt / 5000) * 100}%, rgba(255,255,255,0.1) 0)`,
              marginBottom: 16, cursor: 'pointer',
            }}
          />
          <div style={{
            background: 'var(--bg-main)', borderRadius: 'var(--radius-sm)',
            padding: '12px 14px', marginBottom: 16,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Projected Annual Return</span>
              <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--green)' }}>+{roi} SPT</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Monthly Earnings</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--green)' }}>+{Math.round(roi / 12)} SPT / mo</span>
            </div>
          </div>
          <button className="btn-primary" style={{ width: '100%' }}>
            ⚡ Stake {stakeAmt} SPT Now
          </button>
        </div>
      </div>
    </div>
  );
}
