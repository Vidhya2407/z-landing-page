import { useState, useEffect } from 'react';

function QRPattern() {
  const cells = [];
  for (let i = 0; i < 7; i++) {
    for (let j = 0; j < 7; j++) {
      const isBorder = i === 0 || i === 6 || j === 0 || j === 6;
      const isInnerSquare = i >= 2 && i <= 4 && j >= 2 && j <= 4;
      cells.push({ id: `${i}-${j}`, filled: isBorder || isInnerSquare || Math.random() > 0.5 });
    }
  }
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 1.5, width: 90, height: 90 }}>
      {cells.map((c) => (
        <div key={c.id} style={{
          background: c.filled ? 'white' : 'transparent',
          borderRadius: 1.5,
        }} />
      ))}
    </div>
  );
}

function HealthCard({ tilt }) {
  return (
    <div style={{
      width: '100%', maxWidth: 360,
      aspectRatio: '1.586 / 1',
      borderRadius: 24,
      background: 'linear-gradient(135deg, #1a0505 0%, #2d0808 30%, #1a0505 60%, #0d0d0d 100%)',
      border: '1px solid rgba(225,6,0,0.3)',
      padding: 20,
      position: 'relative',
      overflow: 'hidden',
      margin: '0 auto',
      transform: `perspective(800px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
      transition: tilt.animating ? 'none' : 'transform 0.4s ease',
      boxShadow: '0 20px 60px rgba(225,6,0,0.2), 0 4px 16px rgba(0,0,0,0.6)',
      cursor: 'default',
    }}>
      <div style={{
        position: 'absolute', top: -60, right: -60,
        width: 200, height: 200, borderRadius: '50%',
        background: 'rgba(225,6,0,0.08)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: -40, left: -40,
        width: 140, height: 140, borderRadius: '50%',
        background: 'rgba(225,6,0,0.05)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 50%, rgba(255,255,255,0.02) 100%)',
        pointerEvents: 'none',
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
            <div style={{
              width: 22, height: 22, background: 'var(--primary-gradient)',
              borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 11, fontWeight: 900, color: 'white',
            }}>S</div>
            <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: '-0.3px' }}>SwasthPe</span>
          </div>
          <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', letterSpacing: '1px' }}>DIGITAL HEALTH CARD</span>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', animation: 'pulse-glow 2s infinite' }} />
            <span style={{ fontSize: 9, color: 'var(--green)', fontWeight: 600 }}>VERIFIED</span>
          </div>
          <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)' }}>Polygon Network</span>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <p style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-0.5px', lineHeight: 1.2 }}>Rahul Kumar</p>
          <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', margin: '4px 0 8px' }}>ID: SPT-2024-IND-87432</p>
          <div style={{ display: 'flex', gap: 16 }}>
            <div>
              <p style={{ fontSize: 8, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.5px' }}>BLOOD GROUP</p>
              <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--critical)' }}>B+</p>
            </div>
            <div>
              <p style={{ fontSize: 8, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.5px' }}>VALID THROUGH</p>
              <p style={{ fontSize: 12, fontWeight: 600 }}>12/2026</p>
            </div>
            <div>
              <p style={{ fontSize: 8, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.5px' }}>POLICY</p>
              <p style={{ fontSize: 10, fontWeight: 600, color: 'var(--amber)' }}>HLT-GOLD</p>
            </div>
          </div>
        </div>
        <div>
          <QRPattern />
        </div>
      </div>

      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 3,
        background: 'linear-gradient(90deg, var(--primary), #FF4D6D, var(--primary))',
        opacity: 0.6,
      }} />
    </div>
  );
}

export default function DigitalHealthCard() {
  const [tilt, setTilt] = useState({ x: 0, y: 0, animating: false });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = -((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setTilt({ x, y, animating: true });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, animating: false });
  };

  const healthInfo = [
    { label: 'Full Name', value: 'Rahul Kumar', icon: '👤' },
    { label: 'Date of Birth', value: '15 March 1992', icon: '🎂' },
    { label: 'Blood Group', value: 'B Positive (B+)', icon: '🩸' },
    { label: 'Allergies', value: 'Penicillin, Pollen', icon: '⚠️' },
    { label: 'Emergency Contact', value: 'Priya Kumar · +91 98765 43210', icon: '📞' },
    { label: 'Insurance Provider', value: 'SwasthPe Gold Plan', icon: '🛡️' },
    { label: 'Policy ID', value: 'SPT-HLT-GOLD-2024-87432', icon: '🔖' },
    { label: 'Blockchain Verified', value: '0x7f3a...e4d2 (Polygon)', icon: '⛓️' },
  ];

  return (
    <div style={{ padding: '16px 16px calc(var(--nav-height) + 24px)', maxWidth: 600, margin: '0 auto' }}>
      <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Digital Health Card</h1>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 20 }}>Blockchain-verified identity</p>

      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ marginBottom: 24, padding: '8px 0' }}
      >
        <HealthCard tilt={tilt} />
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        <button className="btn-primary" style={{ flex: 1, fontSize: 13 }}>
          📤 Share Card
        </button>
        <button className="btn-ghost" style={{ flex: 1, fontSize: 13 }}>
          📥 Download PDF
        </button>
      </div>

      <div className="glass-card" style={{ padding: 16, marginBottom: 16 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Health Information</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {healthInfo.map((item, i) => (
            <div key={i} style={{
              display: 'flex', gap: 12, alignItems: 'flex-start',
              padding: '10px 0',
              borderBottom: i < healthInfo.length - 1 ? '1px solid var(--border)' : 'none',
            }}>
              <span style={{ fontSize: 16, flexShrink: 0, marginTop: 1 }}>{item.icon}</span>
              <div>
                <p style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 500, marginBottom: 1 }}>{item.label}</p>
                <p style={{ fontSize: 13, fontWeight: 600 }}>{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card" style={{
        padding: 16,
        background: 'rgba(0,200,83,0.05)',
        border: '1px solid rgba(0,200,83,0.2)',
      }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8 }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(0,200,83,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>✅</div>
          <div>
            <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--green)' }}>Blockchain Verified</p>
            <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>Secured on Polygon Network</p>
          </div>
        </div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', fontFamily: 'monospace', wordBreak: 'break-all' }}>
          TX: 0x7f3a8b4c2d1e9f0a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4d2
        </div>
      </div>
    </div>
  );
}
