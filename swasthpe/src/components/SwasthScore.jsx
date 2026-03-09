import { useState, useEffect } from 'react';

const METRICS = [
  { id: 'steps',    label: 'Daily Steps',       value: 8432,  max: 10000, unit: 'steps',  score: 84, icon: '👟', color: '#00C853', tip: '1,568 more to hit 10K goal' },
  { id: 'heart',    label: 'Resting Heart Rate', value: 68,    max: 100,   unit: 'bpm',   score: 88, icon: '❤️', color: '#FF4D6D', tip: 'Excellent — below 70 bpm' },
  { id: 'sleep',    label: 'Sleep Quality',      value: 7.2,   max: 9,     unit: 'hrs',   score: 80, icon: '😴', color: '#a78bfa', tip: '7-9 hrs is optimal range' },
  { id: 'bmi',      label: 'BMI Index',          value: 22.4,  max: 30,    unit: 'kg/m²', score: 90, icon: '⚖️', color: '#38BDF8', tip: 'Normal range: 18.5–24.9' },
  { id: 'diet',     label: 'Diet Logging',       value: 5,     max: 7,     unit: 'days/wk', score: 71, icon: '🥗', color: '#FFB300', tip: 'Log 2 more days this week' },
  { id: 'doctor',   label: 'Medical Compliance', value: 3,     max: 4,     unit: 'visits', score: 75, icon: '🩺', color: '#00C853', tip: '1 more visit recommended' },
  { id: 'water',    label: 'Hydration',          value: 1.8,   max: 3,     unit: 'litres', score: 60, icon: '💧', color: '#38BDF8', tip: 'Drink 1.2L more today' },
  { id: 'stress',   label: 'Stress Level',       value: 28,    max: 100,   unit: '%',      score: 72, icon: '🧘', color: '#a78bfa', tip: 'Moderate — try meditation' },
];

const LEADERBOARD = [
  { rank: 1,  name: 'HealthChamp_42',  score: 97, delta: '+5', badge: '💠', streak: 90 },
  { rank: 2,  name: 'FitWarrior_99',   score: 95, delta: '+3', badge: '💠', streak: 84 },
  { rank: 3,  name: 'SwasthKing_07',   score: 93, delta: '+7', badge: '💎', streak: 76 },
  { rank: 4,  name: 'ActiveLife_23',   score: 91, delta: '+2', badge: '💎', streak: 70 },
  { rank: 5,  name: 'ZenMaster_55',    score: 89, delta: '+6', badge: '🥇', streak: 65 },
  { rank: 6,  name: 'RahulKumar',      score: 78, delta: '+4', badge: '🥇', streak: 45, isYou: true },
  { rank: 7,  name: 'HealthPro_11',    score: 76, delta: '+1', badge: '🥇', streak: 41 },
  { rank: 8,  name: 'WellnessGuru_88', score: 74, delta: '+3', badge: '🥈', streak: 38 },
  { rank: 9,  name: 'Swasthya_12',     score: 71, delta: '+2', badge: '🥈', streak: 30 },
  { rank: 10, name: 'FitLife_007',     score: 69, delta: '+5', badge: '🥈', streak: 27 },
];

const SCORE = 78;
const DISCOUNT_TIERS = [
  { min: 0,  max: 60, label: 'Starter',   discount: '0%',   coin: '1×',   color: 'var(--text-muted)' },
  { min: 60, max: 70, label: 'Active',    discount: '5%',   coin: '1.2×', color: '#38BDF8' },
  { min: 70, max: 80, label: 'Healthy',   discount: '8%',   coin: '1.5×', color: 'var(--amber)', current: true },
  { min: 80, max: 90, label: 'Fit',       discount: '10%',  coin: '1.78×',color: 'var(--green)' },
  { min: 90, max: 101,label: 'Elite',     discount: '15%',  coin: '2×',   color: '#a78bfa' },
];

function RiskRadarChart({ size = 240 }) {
  const [animate, setAnimate] = useState(false);
  useEffect(() => { setTimeout(() => setAnimate(true), 400); }, []);

  const cx = size / 2, cy = size / 2, maxR = size * 0.38;
  const axes = [
    { label: 'Fitness',     value: 0.84, color: '#00C853' },
    { label: 'Nutrition',   value: 0.71, color: '#FFB300' },
    { label: 'Sleep',       value: 0.80, color: '#a78bfa' },
    { label: 'Stress',      value: 0.72, color: '#FF4D6D' },
    { label: 'Preventive',  value: 0.75, color: '#38BDF8' },
  ];
  const n = axes.length;

  const angleOf = (i) => (Math.PI * 2 * i) / n - Math.PI / 2;

  const getPoint = (i, r) => ({
    x: cx + r * Math.cos(angleOf(i)),
    y: cy + r * Math.sin(angleOf(i)),
  });

  const rings = [0.25, 0.5, 0.75, 1.0];

  const ringPath = (r) => {
    const pts = axes.map((_, i) => getPoint(i, maxR * r));
    return pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') + ' Z';
  };

  const dataPath = axes.map((axis, i) => {
    const r = animate ? maxR * axis.value : 0;
    const p = getPoint(i, r);
    return `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }).join(' ') + ' Z';

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
      borderRadius: 20, padding: 20, display: 'flex', flexDirection: 'column', alignItems: 'center',
    }}>
      <p style={{ fontSize: 14, fontWeight: 800, marginBottom: 4, alignSelf: 'flex-start' }}>🧬 Risk Radar</p>
      <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 16, alignSelf: 'flex-start' }}>5-dimensional health profile</p>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size}>
          {rings.map((r, ri) => (
            <path key={ri} d={ringPath(r)}
              fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
          ))}
          {axes.map((_, i) => {
            const outer = getPoint(i, maxR);
            return <line key={i} x1={cx} y1={cy} x2={outer.x} y2={outer.y} stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>;
          })}
          <path d={dataPath}
            fill="rgba(225,6,0,0.12)"
            stroke="#E10600"
            strokeWidth="2"
            strokeLinejoin="round"
            style={{ transition: 'd 1s cubic-bezier(0.4,0,0.2,1)' }}
          />
          {axes.map((axis, i) => {
            const r = animate ? maxR * axis.value : 0;
            const p = getPoint(i, r);
            return (
              <circle key={i} cx={p.x} cy={p.y} r="4"
                fill={axis.color} stroke="var(--bg-surface)" strokeWidth="2"
                style={{ transition: `cx 1s ease, cy 1s ease` }}
              />
            );
          })}
          {axes.map((axis, i) => {
            const lp = getPoint(i, maxR + 18);
            return (
              <text key={i} x={lp.x} y={lp.y}
                textAnchor="middle" dominantBaseline="central"
                fill="rgba(255,255,255,0.55)" fontSize="10" fontWeight="600"
              >{axis.label}</text>
            );
          })}
        </svg>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', marginTop: 10 }}>
        {axes.map(a => (
          <div key={a.label} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: a.color, flexShrink: 0 }}/>
            <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{a.label}: <strong style={{ color: a.color }}>{Math.round(a.value * 100)}</strong></span>
          </div>
        ))}
      </div>
    </div>
  );
}

function LeaderboardPanel() {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
      borderRadius: 20, padding: 18,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <div>
          <p style={{ fontSize: 14, fontWeight: 800 }}>🏆 Health Leaderboard</p>
          <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>Top improvers this month · Anonymous nicknames</p>
        </div>
        <span style={{
          fontSize: 10, fontWeight: 700, color: 'var(--green)',
          background: 'rgba(0,200,83,0.1)', border: '1px solid rgba(0,200,83,0.2)',
          borderRadius: 8, padding: '3px 9px',
        }}>LIVE</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {LEADERBOARD.map((entry) => (
          <div key={entry.rank} style={{
            display: 'flex', gap: 10, alignItems: 'center',
            padding: '10px 12px', borderRadius: 12,
            background: entry.isYou
              ? 'linear-gradient(135deg, rgba(225,6,0,0.1) 0%, rgba(21,21,21,0.97) 100%)'
              : 'rgba(255,255,255,0.02)',
            border: `1px solid ${entry.isYou ? 'rgba(225,6,0,0.3)' : 'var(--border)'}`,
            transition: 'all 0.2s ease',
          }}>
            <div style={{
              width: 26, height: 26, borderRadius: '50%', flexShrink: 0,
              background: entry.rank <= 3 ? `rgba(255,215,0,0.15)` : 'rgba(255,255,255,0.05)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: entry.rank <= 3 ? 14 : 11, fontWeight: 800,
              color: entry.rank <= 3 ? '#FFD700' : 'var(--text-muted)',
            }}>
              {entry.rank <= 3 ? ['🥇','🥈','🥉'][entry.rank - 1] : entry.rank}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <p style={{ fontSize: 13, fontWeight: entry.isYou ? 800 : 600, color: entry.isYou ? 'var(--primary)' : 'white', lineHeight: 1.2 }}>
                  {entry.name}
                </p>
                {entry.isYou && (
                  <span style={{ fontSize: 9, background: 'var(--primary)', color: 'white', borderRadius: 4, padding: '1px 5px', fontWeight: 700 }}>YOU</span>
                )}
              </div>
              <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>{entry.streak}-day streak</p>
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <p style={{ fontSize: 15, fontWeight: 800, color: entry.isYou ? 'var(--primary)' : 'white' }}>{entry.score}</p>
              <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--green)' }}>{entry.delta} pts</p>
            </div>
            <div style={{ fontSize: 18, flexShrink: 0 }}>{entry.badge}</div>
          </div>
        ))}
      </div>
      <div style={{
        marginTop: 12, padding: '10px 12px',
        background: 'rgba(56,189,248,0.06)', border: '1px solid rgba(56,189,248,0.15)',
        borderRadius: 10, fontSize: 11, color: '#38BDF8', fontWeight: 600,
      }}>
        📊 You are in the top 6% of SwasthPe users · Improve by 3 pts to enter Top 5
      </div>
    </div>
  );
}

function ScoreRing({ score, size = 180 }) {
  const r = size * 0.38, circ = 2 * Math.PI * r;
  const offset = circ * (1 - score / 100);
  const color = score >= 90 ? '#a78bfa' : score >= 80 ? '#00C853' : score >= 70 ? '#FFB300' : '#FF4D6D';

  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={color}/>
            <stop offset="100%" stopColor={color + 'aa'}/>
          </linearGradient>
        </defs>
        <circle cx={size/2} cy={size/2} r={r}
          fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={size * 0.055}/>
        <circle cx={size/2} cy={size/2} r={r}
          fill="none" stroke="url(#scoreGrad)" strokeWidth={size * 0.055}
          strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1.6s cubic-bezier(0.4,0,0.2,1), stroke 0.4s' }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: 2,
      }}>
        <span style={{ fontSize: size * 0.22, fontWeight: 900, lineHeight: 1, color }}>{score}</span>
        <span style={{ fontSize: size * 0.085, color: 'var(--text-muted)', fontWeight: 600 }}>SwasthScore™</span>
        <span style={{
          fontSize: size * 0.075,
          color: color, fontWeight: 700,
          background: `${color}18`, borderRadius: 4, padding: '2px 6px',
          marginTop: 2,
        }}>
          {score >= 90 ? 'ELITE' : score >= 80 ? 'FIT' : score >= 70 ? 'HEALTHY' : 'ACTIVE'}
        </span>
      </div>
    </div>
  );
}

function MetricBar({ metric, animate }) {
  const pct = metric.score;
  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
      borderRadius: 14, padding: '12px 14px',
      transition: 'all 0.2s ease',
    }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = metric.color + '40'; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 18 }}>{metric.icon}</span>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.2 }}>{metric.label}</p>
            <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>{metric.tip}</p>
          </div>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <p style={{ fontSize: 14, fontWeight: 800, color: metric.color }}>{metric.score}</p>
          <p style={{ fontSize: 9, color: 'var(--text-muted)' }}>/ 100</p>
        </div>
      </div>
      <div style={{ height: 5, background: 'var(--border)', borderRadius: 4, overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          width: animate ? `${pct}%` : '0%',
          background: `linear-gradient(90deg, ${metric.color}, ${metric.color}bb)`,
          borderRadius: 4,
          transition: 'width 1.2s cubic-bezier(0.4,0,0.2,1)',
          boxShadow: `0 0 6px ${metric.color}66`,
        }}/>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 5 }}>
        <span style={{ fontSize: 9, color: 'var(--text-muted)' }}>
          {metric.value} {metric.unit}
        </span>
        <span style={{ fontSize: 9, color: 'var(--text-muted)' }}>
          Target: {metric.max} {metric.unit}
        </span>
      </div>
    </div>
  );
}

export default function SwasthScore() {
  const [animate, setAnimate] = useState(false);
  const [activeTab, setActiveTab] = useState('score');
  const currentTier = DISCOUNT_TIERS.find(t => SCORE >= t.min && SCORE < t.max) || DISCOUNT_TIERS[2];
  const nextTier = DISCOUNT_TIERS[DISCOUNT_TIERS.indexOf(currentTier) + 1];

  useEffect(() => { setTimeout(() => setAnimate(true), 200); }, []);

  return (
    <div style={{ padding: '16px 16px calc(var(--nav-height) + 24px)' }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>

        <div style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 2 }}>
            <h1 style={{ fontSize: 20, fontWeight: 900 }}>SwasthScore™</h1>
            <span style={{
              fontSize: 9, fontWeight: 800, letterSpacing: '1px',
              background: 'var(--primary-gradient)', color: 'white',
              borderRadius: 6, padding: '3px 7px',
            }}>AI POWERED</span>
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
            Your proprietary health intelligence index — drives insurance growth & premium discounts
          </p>
        </div>

        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 20 }}>
          <div style={{
            background: 'linear-gradient(145deg, rgba(225,6,0,0.1) 0%, rgba(21,21,21,0.97) 100%)',
            border: '1px solid rgba(225,6,0,0.2)',
            borderRadius: 22, padding: 20,
            display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap', flex: '1 1 300px',
          }}>
            <ScoreRing score={SCORE} size={160} />
            <div style={{ flex: 1, minWidth: 160 }}>
              <div style={{ marginBottom: 14 }}>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 3 }}>Current Tier</p>
                <p style={{ fontSize: 18, fontWeight: 800, color: currentTier.color }}>{currentTier.label}</p>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                  Premium Cashback: <strong style={{ color: 'var(--green)' }}>{currentTier.discount}</strong> ·
                  Multiplier: <strong style={{ color: currentTier.color }}>{currentTier.coin}</strong>
                </p>
              </div>
              {nextTier && (
                <div style={{
                  background: 'rgba(0,200,83,0.07)', border: '1px solid rgba(0,200,83,0.18)',
                  borderRadius: 10, padding: '10px 12px',
                }}>
                  <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 3 }}>
                    🎯 {nextTier.min - SCORE} points to reach <strong style={{ color: nextTier.color }}>{nextTier.label}</strong>
                  </p>
                  <div style={{ height: 5, background: 'var(--border)', borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${((SCORE - currentTier.min) / (nextTier.min - currentTier.min)) * 100}%`,
                      background: 'var(--green)', borderRadius: 4,
                      transition: 'width 1.4s ease',
                    }}/>
                  </div>
                  <p style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>
                    Unlock: {nextTier.discount} cashback · {nextTier.coin} coin multiplier
                  </p>
                </div>
              )}
            </div>
          </div>

          <div style={{
            flex: '1 1 220px',
            display: 'flex', flexDirection: 'column', gap: 10,
          }}>
            {[
              { label: 'Weekly Improvement', value: '+3.2 pts', icon: '📈', color: 'var(--green)' },
              { label: 'Streak', value: '12 Days', icon: '🔥', color: 'var(--amber)' },
              { label: 'Premium Saved', value: '₹240/mo', icon: '💰', color: 'var(--green)' },
              { label: 'SPT Multiplier', value: '1.5×', icon: '🪙', color: 'var(--primary)' },
            ].map(s => (
              <div key={s.label} style={{
                background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
                borderRadius: 14, padding: '12px 14px',
                display: 'flex', gap: 10, alignItems: 'center',
              }}>
                <span style={{ fontSize: 20, flexShrink: 0 }}>{s.icon}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>{s.label}</p>
                  <p style={{ fontSize: 16, fontWeight: 800, color: s.color }}>{s.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 16, overflowX: 'auto', scrollbarWidth: 'none' }}>
          {[
            { id: 'score',  label: '📊 Breakdown' },
            { id: 'radar',  label: '🧬 Radar' },
            { id: 'tiers',  label: '🏆 Tiers' },
            { id: 'improve',label: '⚡ Improve' },
            { id: 'board',  label: '🏅 Leaderboard' },
          ].map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
              flex: 1, padding: '9px 12px', borderRadius: 'var(--radius-md)',
              background: activeTab === t.id ? 'var(--primary-gradient)' : 'var(--bg-card)',
              border: `1px solid ${activeTab === t.id ? 'transparent' : 'var(--border)'}`,
              color: activeTab === t.id ? 'white' : 'var(--text-secondary)',
              fontSize: 12, fontWeight: 600, cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}>{t.label}</button>
          ))}
        </div>

        {activeTab === 'score' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: 10,
          }}>
            {METRICS.map(m => <MetricBar key={m.id} metric={m} animate={animate} />)}
          </div>
        )}

        {activeTab === 'radar' && (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <RiskRadarChart size={280} />
          </div>
        )}

        {activeTab === 'board' && <LeaderboardPanel />}

        {activeTab === 'tiers' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {DISCOUNT_TIERS.map((tier, i) => {
              const isCurrent = tier.current || (SCORE >= tier.min && SCORE < tier.max);
              const isPast = SCORE >= tier.max;
              return (
                <div key={tier.label} style={{
                  background: isCurrent
                    ? `linear-gradient(135deg, ${tier.color}12 0%, rgba(21,21,21,0.97) 100%)`
                    : 'rgba(255,255,255,0.03)',
                  border: `1.5px solid ${isCurrent ? tier.color + '44' : 'var(--border)'}`,
                  borderRadius: 16, padding: '14px 16px',
                  display: 'flex', gap: 14, alignItems: 'center',
                  opacity: isPast ? 0.6 : 1,
                }}>
                  <div style={{
                    width: 42, height: 42, borderRadius: '50%',
                    background: `${tier.color}18`, border: `1.5px solid ${tier.color}40`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 20, flexShrink: 0,
                  }}>
                    {isPast ? '✅' : isCurrent ? '📍' : '🔒'}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 3 }}>
                      <p style={{ fontSize: 14, fontWeight: 800, color: tier.color }}>{tier.label}</p>
                      <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                        Score {tier.min}–{tier.max === 101 ? '100' : tier.max - 1}
                      </span>
                      {isCurrent && (
                        <span style={{
                          fontSize: 9, fontWeight: 800, color: 'white',
                          background: 'var(--primary-gradient)', borderRadius: 4, padding: '2px 6px',
                        }}>YOU ARE HERE</span>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: 16 }}>
                      <span style={{ fontSize: 12, color: 'var(--green)', fontWeight: 600 }}>
                        {tier.discount} Premium Cashback
                      </span>
                      <span style={{ fontSize: 12, color: 'var(--amber)', fontWeight: 600 }}>
                        {tier.coin} Coin Multiplier
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'improve' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: 12,
          }}>
            {[
              { action: 'Log 3 more meals this week', impact: '+4 pts', effort: 'Easy', icon: '🥗', color: 'var(--green)' },
              { action: 'Drink 2L water daily', impact: '+3 pts', effort: 'Easy', icon: '💧', color: '#38BDF8' },
              { action: 'Sleep 7.5+ hours tonight', impact: '+2 pts', effort: 'Easy', icon: '😴', color: '#a78bfa' },
              { action: 'Walk 10,000 steps today', impact: '+5 pts', effort: 'Moderate', icon: '👟', color: 'var(--amber)' },
              { action: 'Book annual health checkup', impact: '+6 pts', effort: 'Moderate', icon: '🩺', color: 'var(--primary)' },
              { action: 'Complete 10-min meditation', impact: '+2 pts', effort: 'Easy', icon: '🧘', color: '#a78bfa' },
            ].map((a, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
                borderRadius: 16, padding: 16,
              }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 12 }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 10,
                    background: `${a.color}15`, border: `1px solid ${a.color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 18, flexShrink: 0,
                  }}>{a.icon}</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.3 }}>{a.action}</p>
                    <div style={{ display: 'flex', gap: 8, marginTop: 5 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--green)' }}>{a.impact}</span>
                      <span style={{
                        fontSize: 10,
                        color: a.effort === 'Easy' ? 'var(--green)' : 'var(--amber)',
                        background: a.effort === 'Easy' ? 'rgba(0,200,83,0.1)' : 'rgba(255,179,0,0.1)',
                        borderRadius: 4, padding: '1px 6px',
                      }}>{a.effort}</span>
                    </div>
                  </div>
                </div>
                <button className="btn-ghost" style={{ width: '100%', fontSize: 12, minHeight: 36 }}>
                  Start Now →
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
