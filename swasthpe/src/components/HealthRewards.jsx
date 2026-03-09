import { useState, useEffect, useRef } from 'react';

const TOTAL_SPT = 12480;
const STREAK_DAYS = 45;
const RANK = 6;

const MISSIONS = [
  { id: 'steps',    icon: '👟', label: 'Walk 10,000 steps', reward: 50,  progress: 84,  freq: 'Daily',    color: '#00C853', done: false },
  { id: 'water',    icon: '💧', label: 'Drink 2L water',    reward: 20,  progress: 60,  freq: 'Daily',    color: '#38BDF8', done: false },
  { id: 'sleep',    icon: '😴', label: 'Sleep 7+ hours',    reward: 30,  progress: 100, freq: 'Daily',    color: '#a78bfa', done: true  },
  { id: 'meals',    icon: '🥗', label: 'Log all 3 meals',   reward: 20,  progress: 100, freq: 'Daily',    color: '#FFB300', done: true  },
  { id: 'meditate', icon: '🧘', label: 'Meditate 10 min',   reward: 25,  progress: 0,   freq: 'Daily',    color: '#FF4D6D', done: false },
  { id: 'checkup',  icon: '🩺', label: 'Book annual checkup',reward: 200, progress: 0,   freq: 'One-time', color: '#E10600', done: false },
  { id: 'referral', icon: '👥', label: 'Refer a friend',    reward: 250, progress: 50,  freq: 'One-time', color: '#FFD700', done: false },
  { id: 'streak7',  icon: '🔥', label: '7-day streak',      reward: 100, progress: 100, freq: 'Weekly',   color: '#FF4D6D', done: true  },
];

const REDEEMABLES = [
  { id: 'consult',   icon: '🩺', label: 'Doctor Consultation',    desc: 'Free 30-min video consult', cost: 200,  color: '#38BDF8', tag: 'Popular' },
  { id: 'meds',      icon: '💊', label: '₹100 Pharmacy Voucher',  desc: 'Off on next medicine order',cost: 300,  color: '#00C853', tag: null },
  { id: 'premium',   icon: '🛡️', label: '5% Premium Discount',   desc: 'Off your next renewal',     cost: 500,  color: '#E10600', tag: 'Best Value' },
  { id: 'checkup',   icon: '🏥', label: 'Full Body Checkup',      desc: '25+ health parameters',     cost: 1000, color: '#a78bfa', tag: 'Comprehensive' },
  { id: 'nft',       icon: '🎖️', label: 'Health NFT Badge',       desc: 'Blockchain achievement',    cost: 750,  color: '#FFD700', tag: 'Limited' },
  { id: 'dietitian', icon: '🥗', label: 'Dietitian Session',      desc: '45-min nutrition consult',  cost: 400,  color: '#FFB300', tag: null },
];

const BADGES = [
  { icon: '🔥', label: '45-Day Streak',   earned: true,  date: 'Feb 15, 2026' },
  { icon: '🏃', label: 'Step Warrior',    earned: true,  date: 'Jan 28, 2026' },
  { icon: '💎', label: 'Zero Claim 2025', earned: true,  date: 'Dec 31, 2025' },
  { icon: '🌟', label: 'Top 10 Rank',     earned: false, date: null },
  { icon: '🧘', label: 'Mindful Month',   earned: false, date: null },
  { icon: '🏆', label: 'Elite Health',    earned: false, date: null },
];

const HISTORY = [
  { icon: '👟', label: 'Step Goal — Day 45',     amount: '+50 SPT',  time: 'Today',         color: 'var(--green)' },
  { icon: '😴', label: 'Sleep Goal Complete',    amount: '+30 SPT',  time: 'Today',         color: 'var(--green)' },
  { icon: '🥗', label: 'Meal Logging Bonus',     amount: '+20 SPT',  time: 'Today',         color: 'var(--green)' },
  { icon: '🔥', label: '7-Day Streak Bonus',     amount: '+100 SPT', time: 'Yesterday',     color: '#FF4D6D' },
  { icon: '👥', label: 'Referral Bonus (Partial)',amount: '+125 SPT', time: 'Feb 24, 2026',  color: '#FFD700' },
  { icon: '🏥', label: 'Doctor Visit Reward',    amount: '+60 SPT',  time: 'Feb 22, 2026',  color: '#38BDF8' },
];

function AnimatedCounter({ target, prefix = '', suffix = '', duration = 1600 }) {
  const [count, setCount] = useState(0);
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const s = Date.now();
    const tick = () => {
      const p = Math.min((Date.now() - s) / duration, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(e * target));
      if (p < 1) requestAnimationFrame(tick);
      else setCount(target);
    };
    requestAnimationFrame(tick);
  }, [target, duration]);
  return <>{prefix}{count.toLocaleString('en-IN')}{suffix}</>;
}

function MissionCard({ mission }) {
  const [claimed, setClaimed] = useState(false);
  return (
    <div style={{
      background: mission.done
        ? 'linear-gradient(145deg, rgba(0,200,83,0.06) 0%, rgba(21,21,21,0.97) 100%)'
        : 'rgba(255,255,255,0.03)',
      border: `1px solid ${mission.done ? 'rgba(0,200,83,0.2)' : 'var(--border)'}`,
      borderRadius: 16, padding: 14,
      opacity: mission.progress === 0 && !mission.done ? 0.7 : 1,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: `${mission.color}15`, border: `1px solid ${mission.color}30`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18,
          }}>{mission.icon}</div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.2 }}>{mission.label}</p>
            <p style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 1 }}>{mission.freq}</p>
          </div>
        </div>
        <div style={{
          background: 'rgba(0,200,83,0.1)', border: '1px solid rgba(0,200,83,0.2)',
          borderRadius: 8, padding: '4px 9px', textAlign: 'center', flexShrink: 0,
        }}>
          <p style={{ fontSize: 13, fontWeight: 900, color: 'var(--green)' }}>+{mission.reward}</p>
          <p style={{ fontSize: 8, color: 'var(--text-muted)', fontWeight: 600 }}>SPT</p>
        </div>
      </div>
      {!mission.done && (
        <div style={{ marginBottom: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
            <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>Progress</span>
            <span style={{ fontSize: 10, fontWeight: 700, color: mission.color }}>{mission.progress}%</span>
          </div>
          <div style={{ height: 6, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
            <div style={{
              height: '100%', width: `${mission.progress}%`,
              background: mission.progress >= 80 ? mission.color : `linear-gradient(90deg, ${mission.color}aa, ${mission.color})`,
              borderRadius: 3, transition: 'width 1s ease',
              boxShadow: `0 0 6px ${mission.color}66`,
            }}/>
          </div>
        </div>
      )}
      {mission.done ? (
        claimed ? (
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--green)' }}>✅ Claimed!</p>
        ) : (
          <button onClick={() => setClaimed(true)} style={{
            width: '100%', background: 'var(--primary-gradient)', border: 'none',
            borderRadius: 10, color: 'white', fontSize: 12, fontWeight: 700,
            padding: '8px', cursor: 'pointer',
          }}>🎁 Claim Reward</button>
        )
      ) : (
        <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>
          {mission.progress > 0 ? `${100 - mission.progress}% to go` : 'Not started'}
        </p>
      )}
    </div>
  );
}

function RedeemCard({ item, canAfford }) {
  const [redeemed, setRedeemed] = useState(false);
  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)', border: `1px solid ${redeemed ? 'rgba(0,200,83,0.3)' : 'var(--border)'}`,
      borderRadius: 16, padding: 14,
      opacity: (!canAfford && !redeemed) ? 0.55 : 1,
      transition: 'all 0.25s ease',
    }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 10 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12,
          background: `${item.color}15`, border: `1px solid ${item.color}30`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 20, flexShrink: 0,
        }}>{item.icon}</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <p style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.3 }}>{item.label}</p>
            {item.tag && (
              <span style={{
                fontSize: 8, fontWeight: 700, flexShrink: 0,
                background: `${item.color}18`, color: item.color,
                border: `1px solid ${item.color}30`, borderRadius: 5, padding: '2px 6px',
              }}>{item.tag}</span>
            )}
          </div>
          <p style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 1 }}>{item.desc}</p>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <p style={{ fontSize: 15, fontWeight: 900, color: item.color }}>
          🪙 {item.cost} <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 400 }}>SPT</span>
        </p>
        {redeemed ? (
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--green)' }}>✅ Redeemed!</p>
        ) : (
          <button
            onClick={() => canAfford && setRedeemed(true)}
            disabled={!canAfford}
            style={{
              background: canAfford ? 'var(--primary-gradient)' : 'rgba(255,255,255,0.06)',
              border: 'none', borderRadius: 10,
              color: canAfford ? 'white' : 'var(--text-muted)',
              fontSize: 11, fontWeight: 700, padding: '7px 14px',
              cursor: canAfford ? 'pointer' : 'not-allowed',
            }}>
            Redeem
          </button>
        )}
      </div>
    </div>
  );
}

export default function HealthRewards() {
  const [tab, setTab] = useState('missions');
  const todayDone = MISSIONS.filter(m => m.done && m.freq === 'Daily').length;
  const todayTotal = MISSIONS.filter(m => m.freq === 'Daily').length;

  return (
    <div style={{ padding: '16px 16px calc(var(--nav-height) + 24px)', maxWidth: 900, margin: '0 auto' }}>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <div style={{
          width: 38, height: 38, borderRadius: 10,
          background: 'var(--primary-gradient)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
        }}>🏆</div>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.2 }}>Health Rewards</h1>
          <p style={{ fontSize: 11, color: 'var(--primary)', fontWeight: 600 }}>Stay healthy · Earn SPT · Unlock benefits</p>
        </div>
      </div>

      <div style={{
        background: 'linear-gradient(135deg, rgba(225,6,0,0.15) 0%, rgba(21,21,21,0.95) 60%)',
        border: '1px solid rgba(225,6,0,0.22)',
        borderRadius: 20, padding: 20, marginBottom: 16,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -50, right: -50, width: 160, height: 160,
          borderRadius: '50%', background: 'var(--primary-glow)', filter: 'blur(40px)', pointerEvents: 'none',
        }}/>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', position: 'relative' }}>
          {[
            { label: 'Total Earned', value: <AnimatedCounter target={TOTAL_SPT} />, suffix: ' SPT', color: 'var(--primary)', big: true },
            { label: 'Today\'s Progress', value: `${todayDone}/${todayTotal}`, suffix: ' tasks', color: 'var(--green)', big: false },
            { label: 'Streak', value: STREAK_DAYS, suffix: ' days 🔥', color: '#FF4D6D', big: false },
            { label: 'Global Rank', value: `#${RANK}`, suffix: '', color: '#FFD700', big: false },
          ].map(s => (
            <div key={s.label} style={{ flex: '1 1 100px', textAlign: 'center' }}>
              <p style={{
                fontSize: s.big ? 28 : 22, fontWeight: 900,
                color: s.color, lineHeight: 1, letterSpacing: s.big ? '-1px' : '0',
              }}>{s.value}{s.suffix}</p>
              <p style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 3 }}>{s.label}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Today: {todayDone}/{todayTotal} missions complete</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--green)' }}>
              +{MISSIONS.filter(m => m.done).reduce((a, m) => a + m.reward, 0)} SPT earned today
            </span>
          </div>
          <div style={{ height: 8, background: 'var(--border)', borderRadius: 4, overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              width: `${(todayDone / todayTotal) * 100}%`,
              background: 'var(--primary-gradient)',
              borderRadius: 4, transition: 'width 1.2s ease',
              boxShadow: '0 0 10px rgba(225,6,0,0.5)',
            }}/>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16, overflowX: 'auto', scrollbarWidth: 'none' }}>
        {[
          { id: 'missions', label: '🎯 Missions' },
          { id: 'redeem',   label: '🎁 Redeem' },
          { id: 'badges',   label: '🏅 Badges' },
          { id: 'history',  label: '📋 History' },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            flexShrink: 0, flex: 1, padding: '9px 14px', borderRadius: 'var(--radius-md)',
            background: tab === t.id ? 'var(--primary-gradient)' : 'var(--bg-card)',
            border: `1px solid ${tab === t.id ? 'transparent' : 'var(--border)'}`,
            color: tab === t.id ? 'white' : 'var(--text-secondary)',
            fontSize: 12, fontWeight: 600, cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}>{t.label}</button>
        ))}
      </div>

      {tab === 'missions' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <p style={{ fontSize: 13, fontWeight: 700 }}>Active Missions</p>
            <span style={{
              fontSize: 10, background: 'rgba(255,179,0,0.12)', color: 'var(--amber)',
              border: '1px solid rgba(255,179,0,0.2)', borderRadius: 8, padding: '3px 8px', fontWeight: 600,
            }}>Resets midnight</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 10 }}>
            {MISSIONS.map(m => <MissionCard key={m.id} mission={m} />)}
          </div>
        </div>
      )}

      {tab === 'redeem' && (
        <div>
          <div style={{
            background: 'rgba(56,189,248,0.06)', border: '1px solid rgba(56,189,248,0.15)',
            borderRadius: 12, padding: '10px 14px', marginBottom: 14,
            display: 'flex', gap: 10, alignItems: 'center',
          }}>
            <span style={{ fontSize: 20 }}>🪙</span>
            <div>
              <p style={{ fontSize: 12, fontWeight: 700 }}>Available Balance: <span style={{ color: 'var(--primary)' }}>{TOTAL_SPT.toLocaleString('en-IN')} SPT</span></p>
              <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>≈ ₹{(TOTAL_SPT * 0.30).toLocaleString('en-IN')} INR equivalent</p>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 10 }}>
            {REDEEMABLES.map(item => (
              <RedeemCard key={item.id} item={item} canAfford={TOTAL_SPT >= item.cost} />
            ))}
          </div>
        </div>
      )}

      {tab === 'badges' && (
        <div>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 14 }}>
            {BADGES.filter(b => b.earned).length} of {BADGES.length} badges earned
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 10 }}>
            {BADGES.map((b, i) => (
              <div key={i} style={{
                background: b.earned
                  ? 'linear-gradient(145deg, rgba(255,215,0,0.08) 0%, rgba(21,21,21,0.97) 100%)'
                  : 'rgba(255,255,255,0.02)',
                border: `1px solid ${b.earned ? 'rgba(255,215,0,0.25)' : 'var(--border)'}`,
                borderRadius: 18, padding: '20px 14px', textAlign: 'center',
                opacity: b.earned ? 1 : 0.45,
                transition: 'all 0.2s ease',
              }}>
                <div style={{
                  fontSize: 36, marginBottom: 8,
                  filter: b.earned ? 'none' : 'grayscale(100%)',
                  animation: b.earned ? 'float 3s ease-in-out infinite' : 'none',
                }}>{b.icon}</div>
                <p style={{ fontSize: 12, fontWeight: 700, color: b.earned ? '#FFD700' : 'var(--text-muted)', lineHeight: 1.3 }}>{b.label}</p>
                {b.earned && b.date && (
                  <p style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 4 }}>Earned {b.date}</p>
                )}
                {!b.earned && (
                  <p style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 4 }}>🔒 Not yet earned</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'history' && (
        <div style={{
          background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
          borderRadius: 18, padding: 16,
        }}>
          <p style={{ fontSize: 13, fontWeight: 700, marginBottom: 14 }}>Recent Rewards</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {HISTORY.map((h, i) => (
              <div key={i} style={{
                display: 'flex', gap: 12, alignItems: 'center',
                padding: '12px 0',
                borderBottom: i < HISTORY.length - 1 ? '1px solid var(--border)' : 'none',
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: `${h.color}15`, border: `1px solid ${h.color}25`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 17, flexShrink: 0,
                }}>{h.icon}</div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 13, fontWeight: 600 }}>{h.label}</p>
                  <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{h.time}</p>
                </div>
                <p style={{ fontSize: 14, fontWeight: 800, color: h.color, flexShrink: 0 }}>{h.amount}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
