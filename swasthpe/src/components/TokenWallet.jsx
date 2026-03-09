import { useState, useEffect, useRef } from 'react';

function AnimatedCounter({ target, prefix = '', suffix = '', duration = 1500 }) {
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

const txHistory = [
  { type: 'mine', label: 'Health Activity Mining', amount: '+85 SPT', time: '10 min ago', icon: '⛏️', color: 'var(--green)' },
  { type: 'stake', label: 'Staking Reward', amount: '+42 SPT', time: '2 hrs ago', icon: '🏦', color: 'var(--amber)' },
  { type: 'spend', label: 'Dr. Sharma Consultation', amount: '-200 SPT', time: '1 day ago', icon: '🩺', color: 'var(--primary)' },
  { type: 'mine', label: 'Daily Step Goal', amount: '+50 SPT', time: '1 day ago', icon: '👟', color: 'var(--green)' },
  { type: 'reward', label: 'Referral Bonus', amount: '+250 SPT', time: '3 days ago', icon: '🎁', color: 'var(--green)' },
  { type: 'spend', label: 'Pharmacy Order', amount: '-120 SPT', time: '4 days ago', icon: '💊', color: 'var(--primary)' },
];

const miningTasks = [
  { label: 'Daily Steps (8000)', progress: 84, reward: '+50 SPT', done: false, icon: '👟' },
  { label: 'Log Meals', progress: 100, reward: '+20 SPT', done: true, icon: '🥗' },
  { label: 'Sleep 7+ hrs', progress: 72, reward: '+30 SPT', done: false, icon: '😴' },
  { label: 'Water 2L', progress: 60, reward: '+15 SPT', done: false, icon: '💧' },
  { label: 'Meditation 10min', progress: 100, reward: '+25 SPT', done: true, icon: '🧘' },
];

function TokenFlowViz() {
  const [animate, setAnimate] = useState(false);
  useEffect(() => { setTimeout(() => setAnimate(true), 300); }, []);

  const nodes = [
    { label: 'Premium', sub: '₹1,200/mo', icon: '💳', color: '#E10600', x: 0 },
    { label: 'Vault',   sub: 'Staked & Locked', icon: '🏦', color: '#FFB300', x: 1 },
    { label: 'Growth',  sub: '+18% p.a.',       icon: '📈', color: '#38BDF8', x: 2 },
    { label: 'Rewards', sub: '155 SPT today',    icon: '🪙', color: '#00C853', x: 3 },
  ];

  return (
    <div style={{
      background: 'linear-gradient(145deg, rgba(225,6,0,0.06) 0%, rgba(21,21,21,0.97) 100%)',
      border: '1px solid rgba(225,6,0,0.18)',
      borderRadius: 20, padding: 18,
    }}>
      <p style={{ fontSize: 13, fontWeight: 800, marginBottom: 4 }}>⛓️ Token Flow Visualization</p>
      <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 16 }}>How your SPT moves through the ecosystem</p>

      <div style={{ display: 'flex', alignItems: 'center', gap: 0, overflowX: 'auto', paddingBottom: 4, scrollbarWidth: 'none' }}>
        {nodes.map((node, i) => (
          <div key={node.label} style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
              opacity: animate ? 1 : 0,
              transform: animate ? 'none' : 'translateY(10px)',
              transition: `all 0.5s ${i * 0.15}s cubic-bezier(0.4,0,0.2,1)`,
            }}>
              <div style={{
                width: 52, height: 52, borderRadius: '50%',
                background: `${node.color}18`,
                border: `2px solid ${node.color}55`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22,
                boxShadow: animate ? `0 0 14px ${node.color}33` : 'none',
                transition: `box-shadow 0.5s ${i * 0.15}s ease`,
              }}>{node.icon}</div>
              <p style={{ fontSize: 11, fontWeight: 700, color: node.color, textAlign: 'center' }}>{node.label}</p>
              <p style={{ fontSize: 9, color: 'var(--text-muted)', textAlign: 'center', whiteSpace: 'nowrap' }}>{node.sub}</p>
            </div>
            {i < nodes.length - 1 && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: 0,
                width: 36, flexShrink: 0, marginBottom: 24,
              }}>
                <div style={{
                  flex: 1, height: 2,
                  background: animate
                    ? `linear-gradient(90deg, ${nodes[i].color}, ${nodes[i+1].color})`
                    : 'var(--border)',
                  transition: `background 0.6s ${i * 0.15 + 0.3}s ease`,
                  borderRadius: 2,
                }}/>
                <div style={{
                  width: 0, height: 0,
                  borderTop: '5px solid transparent',
                  borderBottom: '5px solid transparent',
                  borderLeft: `6px solid ${animate ? nodes[i+1].color : 'var(--border)'}`,
                  transition: `border-left-color 0.6s ${i * 0.15 + 0.3}s ease`,
                  flexShrink: 0,
                }}/>
              </div>
            )}
          </div>
        ))}
      </div>

      <div style={{ marginTop: 14, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {[
          { label: 'Mining Yield', value: '12.4%', color: 'var(--green)' },
          { label: 'Staking APY', value: '14.2%', color: 'var(--amber)' },
          { label: 'Reward Pool', value: '₹2.4L', color: '#38BDF8' },
        ].map(s => (
          <div key={s.label} style={{
            flex: 1, minWidth: 80,
            background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '8px 10px', textAlign: 'center',
          }}>
            <p style={{ fontSize: 14, fontWeight: 800, color: s.color }}>{s.value}</p>
            <p style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 2 }}>{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TokenWallet() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div style={{ padding: '16px 16px calc(var(--nav-height) + 24px)', maxWidth: 680, margin: '0 auto' }}>
      <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Token Wallet</h1>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16 }}>Your SwasthPe Token (SPT) hub</p>

      <div className="glass-card" style={{
        padding: 20, marginBottom: 16,
        background: 'linear-gradient(135deg, rgba(225,6,0,0.15) 0%, rgba(21,21,21,0.95) 60%)',
        border: '1px solid rgba(225,6,0,0.25)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -50, right: -50,
          width: 180, height: 180, borderRadius: '50%',
          background: 'var(--primary-glow)', filter: 'blur(50px)',
          pointerEvents: 'none',
        }} />
        <p style={{ fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.5px', marginBottom: 4 }}>TOTAL SPT BALANCE</p>
        <p style={{ fontSize: 40, fontWeight: 900, letterSpacing: '-2px', lineHeight: 1, marginBottom: 4 }}>
          <AnimatedCounter target={12480} />
          <span style={{ fontSize: 18, color: 'var(--primary)', fontWeight: 600, marginLeft: 6 }}>SPT</span>
        </p>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16 }}>
          ≈ ₹<AnimatedCounter target={3744} duration={2000} /> INR
          <span style={{ fontSize: 12, color: 'var(--green)', marginLeft: 8 }}>▲ 12.4% this week</span>
        </p>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn-primary" style={{ flex: 1, fontSize: 13 }}>⛏️ Mine Tokens</button>
          <button className="btn-ghost" style={{ flex: 1, fontSize: 13 }}>📤 Transfer</button>
          <button className="btn-ghost" style={{ flex: 1, fontSize: 13 }}>🔄 Swap</button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {[
          { id: 'overview', label: '📊 Overview' },
          { id: 'mine', label: '⛏️ Mine' },
          { id: 'history', label: '📋 History' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              flex: 1, padding: '9px 12px',
              borderRadius: 'var(--radius-md)',
              background: activeTab === tab.id ? 'var(--primary-gradient)' : 'var(--bg-card)',
              border: `1px solid ${activeTab === tab.id ? 'transparent' : 'var(--border)'}`,
              color: activeTab === tab.id ? 'white' : 'var(--text-secondary)',
              fontSize: 12, fontWeight: 600, cursor: 'pointer',
              transition: 'all var(--duration-fast) var(--transition)',
            }}
          >{tab.label}</button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[
              { label: 'Staked', value: '3,200 SPT', sub: '14.2% APY', icon: '🏦', color: 'var(--amber)' },
              { label: 'Earned Today', value: '+155 SPT', sub: '4 activities', icon: '⚡', color: 'var(--green)' },
              { label: 'Redeemed', value: '1,240 SPT', sub: 'This month', icon: '🎁', color: 'var(--primary)' },
              { label: 'Referral Bonus', value: '500 SPT', sub: '2 referrals', icon: '👥', color: '#38BDF8' },
            ].map((s) => (
              <div key={s.label} className="glass-card" style={{ padding: '14px 12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4 }}>{s.label}</p>
                    <p style={{ fontSize: 16, fontWeight: 800, color: s.color }}>{s.value}</p>
                    <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{s.sub}</p>
                  </div>
                  <span style={{ fontSize: 22 }}>{s.icon}</span>
                </div>
              </div>
            ))}
          </div>

          <TokenFlowViz />

          <div className="glass-card" style={{ padding: 16 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Token Utility</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: 'Pay for consultations', pct: 45, icon: '🩺' },
                { label: 'Purchase medicines', pct: 22, icon: '💊' },
                { label: 'Insurance premium', pct: 18, icon: '🛡️' },
                { label: 'Staking & earning', pct: 15, icon: '📈' },
              ].map((u) => (
                <div key={u.label} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span style={{ fontSize: 16, flexShrink: 0 }}>{u.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{u.label}</span>
                      <span style={{ fontSize: 12, fontWeight: 600 }}>{u.pct}%</span>
                    </div>
                    <div style={{ height: 4, background: 'var(--border)', borderRadius: 4, overflow: 'hidden' }}>
                      <div style={{
                        height: '100%', width: `${u.pct}%`,
                        background: 'var(--primary-gradient)', borderRadius: 4,
                        transition: 'width 1s ease',
                      }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'mine' && (
        <div className="glass-card" style={{ padding: 16 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Daily Mining Tasks</h3>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 14 }}>Complete health activities to earn SPT</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {miningTasks.map((task) => (
              <div key={task.label} style={{
                background: task.done ? 'rgba(0,200,83,0.05)' : 'var(--bg-main)',
                borderRadius: 'var(--radius-md)',
                padding: '12px 14px',
                border: `1px solid ${task.done ? 'rgba(0,200,83,0.2)' : 'var(--border)'}`,
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: task.done ? 0 : 8 }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <span style={{ fontSize: 20 }}>{task.icon}</span>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{task.label}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--green)' }}>{task.reward}</span>
                    {task.done && <span style={{ fontSize: 16 }}>✅</span>}
                  </div>
                </div>
                {!task.done && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                      <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>Progress</span>
                      <span style={{ fontSize: 10, fontWeight: 600 }}>{task.progress}%</span>
                    </div>
                    <div style={{ height: 5, background: 'var(--border)', borderRadius: 4, overflow: 'hidden' }}>
                      <div style={{
                        height: '100%', width: `${task.progress}%`,
                        background: task.progress >= 80 ? 'var(--green)' : 'var(--primary-gradient)',
                        borderRadius: 4, transition: 'width 1s ease',
                      }} />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="glass-card" style={{ padding: 16 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Transaction History</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {txHistory.map((tx, i) => (
              <div key={i} style={{
                display: 'flex', gap: 12, alignItems: 'center',
                padding: '12px 0',
                borderBottom: i < txHistory.length - 1 ? '1px solid var(--border)' : 'none',
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 'var(--radius-sm)',
                  background: `${tx.color}20`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 17, flexShrink: 0,
                }}>{tx.icon}</div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 13, fontWeight: 600 }}>{tx.label}</p>
                  <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{tx.time}</p>
                </div>
                <p style={{ fontSize: 14, fontWeight: 700, color: tx.color, flexShrink: 0 }}>{tx.amount}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
