import { useState } from 'react';

const generateSparkline = (n = 12, base = 50) => {
  const d = [];
  let v = base;
  for (let i = 0; i < n; i++) {
    v += (Math.random() - 0.45) * 15;
    d.push(Math.max(10, v));
  }
  return d;
};

function Sparkline({ data, color = '#E10600', height = 40, width = 120 }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * height;
    return `${x},${y}`;
  }).join(' ');
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} preserveAspectRatio="none">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const metrics = [
  { label: 'Total Users', value: '1,24,890', change: '+2,340', pos: true, icon: '👥', data: generateSparkline(12, 100) },
  { label: 'Active Today', value: '18,432', change: '+1,205', pos: true, icon: '🟢', data: generateSparkline(12, 50) },
  { label: 'Token Supply', value: '4.8M SPT', change: '+80K', pos: true, icon: '🪙', data: generateSparkline(12, 60) },
  { label: 'Revenue (₹)', value: '₹38.4L', change: '+₹4.2L', pos: true, icon: '💰', data: generateSparkline(12, 70) },
  { label: 'Consultations', value: '4,210', change: '-180', pos: false, icon: '🩺', data: generateSparkline(12, 40) },
  { label: 'SOS Alerts', value: '32', change: '+5', pos: false, icon: '🚨', data: generateSparkline(12, 20) },
];

const users = [
  { name: 'Priya Sharma', city: 'Mumbai', plan: 'Gold', tokens: 8420, status: 'active' },
  { name: 'Raj Patel', city: 'Ahmedabad', plan: 'Silver', tokens: 3200, status: 'active' },
  { name: 'Kavya Reddy', city: 'Hyderabad', plan: 'Gold', tokens: 12080, status: 'inactive' },
  { name: 'Arjun Singh', city: 'Delhi', plan: 'Platinum', tokens: 28400, status: 'active' },
  { name: 'Meera Nair', city: 'Kochi', plan: 'Silver', tokens: 5640, status: 'active' },
  { name: 'Vikram Kumar', city: 'Bangalore', plan: 'Gold', tokens: 9100, status: 'suspended' },
];

const ambulances = [
  { id: 'MH02-1234', driver: 'Ravi Kumar', status: 'On Call', location: 'Andheri West' },
  { id: 'DL01-4567', driver: 'Suresh Yadav', status: 'Available', location: 'Connaught Place' },
  { id: 'KA05-8901', driver: 'Mohan Das', status: 'Available', location: 'Koramangala' },
  { id: 'TN07-2345', driver: 'Prakash R', status: 'On Call', location: 'T. Nagar' },
];

export default function AdminPanel() {
  const [tab, setTab] = useState('overview');

  return (
    <div style={{ padding: '16px 16px calc(var(--nav-height) + 24px)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <span style={{ fontSize: 20 }}>⚙️</span>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 800 }}>Admin Panel</h1>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>SwasthPe Operations Dashboard</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 6, marginBottom: 16, overflowX: 'auto', scrollbarWidth: 'none' }}>
          {[
            { id: 'overview', label: '📊 Overview' },
            { id: 'users', label: '👥 Users' },
            { id: 'tokens', label: '🪙 Tokens' },
            { id: 'ambulance', label: '🚑 Ambulance' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                padding: '8px 14px', borderRadius: 'var(--radius-full)',
                background: tab === t.id ? 'var(--primary-gradient)' : 'var(--bg-card)',
                border: `1px solid ${tab === t.id ? 'transparent' : 'var(--border)'}`,
                color: tab === t.id ? 'white' : 'var(--text-secondary)',
                fontSize: 12, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
                transition: 'all var(--duration-fast) var(--transition)',
              }}
            >{t.label}</button>
          ))}
        </div>

        {tab === 'overview' && (
          <>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: 10, marginBottom: 16,
            }}>
              {metrics.map((m) => (
                <div key={m.label} className="glass-card" style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{m.label}</span>
                    <span style={{ fontSize: 16 }}>{m.icon}</span>
                  </div>
                  <p style={{ fontSize: 20, fontWeight: 800, marginBottom: 3 }}>{m.value}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                    <span style={{ fontSize: 11, fontWeight: 600, color: m.pos ? 'var(--green)' : 'var(--critical)' }}>
                      {m.pos ? '▲' : '▼'} {m.change}
                    </span>
                    <Sparkline data={m.data} color={m.pos ? '#00C853' : '#E10600'} />
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
              <div className="glass-card" style={{ padding: 16 }}>
                <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>Revenue Breakdown</h3>
                {[
                  { label: 'Consultations', pct: 42, color: 'var(--primary)' },
                  { label: 'Insurance', pct: 28, color: 'var(--amber)' },
                  { label: 'Pharmacy', pct: 18, color: '#38BDF8' },
                  { label: 'Token Fees', pct: 12, color: 'var(--green)' },
                ].map((r) => (
                  <div key={r.label} style={{ marginBottom: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{r.label}</span>
                      <span style={{ fontSize: 12, fontWeight: 600 }}>{r.pct}%</span>
                    </div>
                    <div style={{ height: 4, background: 'var(--border)', borderRadius: 4 }}>
                      <div style={{ height: '100%', width: `${r.pct}%`, background: r.color, borderRadius: 4 }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="glass-card" style={{ padding: 16 }}>
                <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>System Health</h3>
                {[
                  { label: 'API Uptime', val: '99.98%', color: 'var(--green)' },
                  { label: 'DB Latency', val: '12ms', color: 'var(--green)' },
                  { label: 'Blockchain Sync', val: 'Active', color: 'var(--green)' },
                  { label: 'CDN Load', val: '34%', color: 'var(--amber)' },
                  { label: 'Active Sessions', val: '8,432', color: 'white' },
                ].map((s) => (
                  <div key={s.label} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '6px 0', borderBottom: '1px solid var(--border)',
                  }}>
                    <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{s.label}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: s.color }}>{s.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {tab === 'users' && (
          <div className="glass-card" style={{ padding: 16, overflowX: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700 }}>User Management</h3>
              <button className="btn-primary" style={{ fontSize: 12, padding: '7px 14px', minHeight: 34 }}>+ Add User</button>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, minWidth: 560 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  {['Name', 'City', 'Plan', 'Tokens', 'Status', 'Actions'].map((h) => (
                    <th key={h} style={{ padding: '8px 10px', textAlign: 'left', fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.5px' }}>{h.toUpperCase()}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.map((u, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '10px 10px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{
                          width: 28, height: 28, borderRadius: '50%',
                          background: 'var(--primary-gradient)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 12, fontWeight: 700, flexShrink: 0,
                        }}>{u.name[0]}</div>
                        <span style={{ fontWeight: 600 }}>{u.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '10px 10px', color: 'var(--text-secondary)' }}>{u.city}</td>
                    <td style={{ padding: '10px 10px' }}>
                      <span style={{
                        padding: '3px 8px', borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 600,
                        background: u.plan === 'Platinum' ? 'rgba(192,192,255,0.1)' : u.plan === 'Gold' ? 'rgba(255,179,0,0.1)' : 'rgba(255,255,255,0.06)',
                        color: u.plan === 'Platinum' ? '#b8b8ff' : u.plan === 'Gold' ? 'var(--amber)' : 'var(--text-secondary)',
                      }}>{u.plan}</span>
                    </td>
                    <td style={{ padding: '10px 10px', fontWeight: 600, color: 'var(--primary)' }}>{u.tokens.toLocaleString()}</td>
                    <td style={{ padding: '10px 10px' }}>
                      <span className={`badge badge-${u.status === 'active' ? 'green' : u.status === 'inactive' ? 'amber' : 'red'}`} style={{ fontSize: 10 }}>
                        {u.status}
                      </span>
                    </td>
                    <td style={{ padding: '10px 10px' }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button style={{ background: 'none', border: '1px solid var(--border)', borderRadius: 6, padding: '3px 8px', color: 'var(--text-secondary)', fontSize: 11, cursor: 'pointer' }}>Edit</button>
                        <button style={{ background: 'none', border: '1px solid rgba(225,6,0,0.3)', borderRadius: 6, padding: '3px 8px', color: 'var(--primary)', fontSize: 11, cursor: 'pointer' }}>Ban</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'tokens' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 10 }}>
              {[
                { label: 'Total Supply', value: '100M SPT', icon: '🪙' },
                { label: 'Circulating', value: '4.8M SPT', icon: '🔄' },
                { label: 'Staked', value: '1.2M SPT', icon: '🏦' },
                { label: 'Burned', value: '240K SPT', icon: '🔥' },
              ].map((t) => (
                <div key={t.label} className="glass-card" style={{ padding: '14px 16px', textAlign: 'center' }}>
                  <div style={{ fontSize: 24, marginBottom: 6 }}>{t.icon}</div>
                  <p style={{ fontSize: 16, fontWeight: 800 }}>{t.value}</p>
                  <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{t.label}</p>
                </div>
              ))}
            </div>
            <div className="glass-card" style={{ padding: 16 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Token Distribution</h3>
              {[
                { label: 'User Rewards', pct: 40, color: 'var(--green)' },
                { label: 'Platform Reserve', pct: 25, color: 'var(--primary)' },
                { label: 'Team & Advisors', pct: 15, color: 'var(--amber)' },
                { label: 'Ecosystem Fund', pct: 12, color: '#38BDF8' },
                { label: 'Liquidity Pool', pct: 8, color: '#a78bfa' },
              ].map((d) => (
                <div key={d.label} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                    <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{d.label}</span>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{d.pct}%</span>
                  </div>
                  <div style={{ height: 6, background: 'var(--border)', borderRadius: 4 }}>
                    <div style={{ height: '100%', width: `${d.pct}%`, background: d.color, borderRadius: 4 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'ambulance' && (
          <div className="glass-card" style={{ padding: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700 }}>Ambulance Fleet</h3>
              <span className="badge badge-green">{ambulances.filter(a => a.status === 'Available').length} Available</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {ambulances.map((a) => (
                <div key={a.id} style={{
                  display: 'flex', gap: 14, alignItems: 'center',
                  padding: '12px 14px',
                  background: 'var(--bg-main)', borderRadius: 'var(--radius-md)',
                  border: `1px solid ${a.status === 'On Call' ? 'rgba(225,6,0,0.3)' : 'var(--border)'}`,
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%',
                    background: a.status === 'On Call' ? 'rgba(225,6,0,0.15)' : 'rgba(0,200,83,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 20, flexShrink: 0,
                    animation: a.status === 'On Call' ? 'pulse-glow 1.5s infinite' : 'none',
                  }}>🚑</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <p style={{ fontSize: 14, fontWeight: 700 }}>{a.id}</p>
                      <span className={`badge badge-${a.status === 'On Call' ? 'red' : 'green'}`} style={{ fontSize: 10 }}>
                        {a.status}
                      </span>
                    </div>
                    <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>👤 {a.driver} · 📍 {a.location}</p>
                  </div>
                  <button style={{
                    background: 'none', border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-sm)', padding: '5px 12px',
                    color: 'var(--text-secondary)', fontSize: 12, cursor: 'pointer',
                  }}>Track</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
