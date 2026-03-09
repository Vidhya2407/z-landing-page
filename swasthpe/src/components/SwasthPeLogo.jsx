export function LogoConcept1({ size = 64, animated = false }) {
  const id = `lg1_${size}`;
  return (
    <svg
      width={size} height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={animated ? { animation: 'float 3s ease-in-out infinite' } : {}}
    >
      <defs>
        <linearGradient id={`${id}_g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E10600"/>
          <stop offset="100%" stopColor="#FF4D6D"/>
        </linearGradient>
        <linearGradient id={`${id}_bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E10600" stopOpacity="0.14"/>
          <stop offset="100%" stopColor="#FF4D6D" stopOpacity="0.04"/>
        </linearGradient>
        <filter id={`${id}_glow`}>
          <feGaussianBlur stdDeviation="1.5" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <path
        d="M32 3 L58 11 L58 38 C58 53 32 62 32 62 C32 62 6 53 6 38 L6 11 Z"
        fill={`url(#${id}_bg)`}
      />
      <path
        d="M32 3 L58 11 L58 38 C58 53 32 62 32 62 C32 62 6 53 6 38 L6 11 Z"
        stroke={`url(#${id}_g)`} strokeWidth="1.6" fill="none"
      />

      <line x1="6" y1="11" x2="13" y2="7" stroke="#FF4D6D" strokeWidth="1" opacity="0.5" strokeLinecap="round"/>
      <line x1="58" y1="11" x2="51" y2="7" stroke="#FF4D6D" strokeWidth="1" opacity="0.5" strokeLinecap="round"/>
      <line x1="6" y1="38" x2="11" y2="44" stroke="#E10600" strokeWidth="1" opacity="0.35" strokeLinecap="round"/>
      <line x1="58" y1="38" x2="53" y2="44" stroke="#E10600" strokeWidth="1" opacity="0.35" strokeLinecap="round"/>

      <path
        d="M39 22 C39 15.5 33 14 28 15.5 C23 17 22 22 26 25 C29 27.5 36 27 38 30 C40 33 39 39 33 41 C27 43 22 40 22 36"
        stroke={`url(#${id}_g)`} strokeWidth="3.8" strokeLinecap="round" fill="none"
        filter={`url(#${id}_glow)`}
      />

      <line x1="37.5" y1="16" x2="48" y2="8" stroke="#FF4D6D" strokeWidth="2" strokeLinecap="round"/>
      <polyline points="43,8 48,8 48,13" fill="none" stroke="#FF4D6D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>

      <circle cx="48" cy="8" r="1.5" fill="#FF4D6D"/>
    </svg>
  );
}

export function LogoConcept2({ size = 64, animated = false }) {
  const id = `lg2_${size}`;
  const cx = 32, cy = 32, r = 4;
  const arms = [
    { x: 32, y: 10 },
    { x: 54, y: 32 },
    { x: 32, y: 54 },
    { x: 10, y: 32 },
  ];
  const satellites = [
    { x: 20, y: 14 }, { x: 44, y: 14 },
    { x: 50, y: 20 }, { x: 50, y: 44 },
    { x: 44, y: 50 }, { x: 20, y: 50 },
    { x: 14, y: 44 }, { x: 14, y: 20 },
  ];

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}_g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E10600"/>
          <stop offset="100%" stopColor="#FF4D6D"/>
        </linearGradient>
        <radialGradient id={`${id}_rg`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF4D6D" stopOpacity="0.4"/>
          <stop offset="100%" stopColor="#E10600" stopOpacity="0"/>
        </radialGradient>
        <filter id={`${id}_glow`}>
          <feGaussianBlur stdDeviation="2" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <circle cx={cx} cy={cy} r={28} fill="rgba(225,6,0,0.05)" stroke="rgba(225,6,0,0.12)" strokeWidth="1"/>

      {arms.map((a, i) => (
        <line key={i} x1={cx} y1={cy} x2={a.x} y2={a.y}
          stroke={`url(#${id}_g)`} strokeWidth="1.5" opacity="0.7"/>
      ))}

      {satellites.map((s, i) => (
        <g key={i}>
          <line x1={i < 2 ? 32 : i < 4 ? arms[1].x : i < 6 ? 32 : arms[3].x}
            y1={i < 2 ? arms[0].y : i < 4 ? 32 : arms[2].y}
            x2={s.x} y2={s.y}
            stroke="rgba(255,77,109,0.35)" strokeWidth="1" strokeDasharray="2 2"/>
          <circle cx={s.x} cy={s.y} r="2.5" fill="rgba(225,6,0,0.15)"
            stroke="rgba(255,77,109,0.5)" strokeWidth="0.8"/>
        </g>
      ))}

      {arms.map((a, i) => (
        <circle key={i} cx={a.x} cy={a.y} r={r}
          fill="rgba(225,6,0,0.15)" stroke={`url(#${id}_g)`} strokeWidth="1.5"/>
      ))}

      <circle cx={cx} cy={cy} r={28} fill={`url(#${id}_rg)`}/>
      <circle cx={cx} cy={cy} r="7" fill="rgba(225,6,0,0.15)"
        stroke={`url(#${id}_g)`} strokeWidth="2" filter={`url(#${id}_glow)`}/>
      <circle cx={cx} cy={cy} r="3.5" fill={`url(#${id}_g)`}/>

      <line x1="32" y1="26" x2="32" y2="38" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.9"/>
      <line x1="26" y1="32" x2="38" y2="32" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.9"/>
    </svg>
  );
}

export function LogoConcept3({ size = 64, animated = false }) {
  const id = `lg3_${size}`;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}_g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E10600"/>
          <stop offset="100%" stopColor="#FF4D6D"/>
        </linearGradient>
        <linearGradient id={`${id}_line`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FF4D6D"/>
          <stop offset="60%" stopColor="#E10600"/>
          <stop offset="100%" stopColor="#FF4D6D"/>
        </linearGradient>
        <filter id={`${id}_glow`}>
          <feGaussianBlur stdDeviation="1.8" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <circle cx="32" cy="32" r="28" stroke={`url(#${id}_g)`} strokeWidth="2"
        fill="rgba(225,6,0,0.06)"/>

      {Array.from({ length: 24 }, (_, i) => {
        const angle = (i / 24) * Math.PI * 2;
        const x1 = 32 + Math.cos(angle) * 27;
        const y1 = 32 + Math.sin(angle) * 27;
        const x2 = 32 + Math.cos(angle) * 24;
        const y2 = 32 + Math.sin(angle) * 24;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="rgba(225,6,0,0.4)" strokeWidth="1"/>;
      })}

      <path
        d="M10 34 L16 34 L20 28 L24 38 L27 32 L30 36 L33 26 L36 42 L39 24 L42 34 L46 30 L50 30 L55 24"
        stroke={`url(#${id}_line)`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        fill="none" filter={`url(#${id}_glow)`}
      />

      <polyline points="50,24 55,24 55,29"
        fill="none" stroke="#FF4D6D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>

      <circle cx="55" cy="24" r="2" fill="#FF4D6D"/>

      <circle cx="32" cy="32" r="5" fill="rgba(225,6,0,0.12)" stroke="rgba(225,6,0,0.3)" strokeWidth="0.8"/>
    </svg>
  );
}

export function AppIcon({ size = 64 }) {
  return (
    <div style={{
      width: size, height: size,
      background: '#0E0E0E',
      borderRadius: size * 0.22,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0,
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(circle at 70% 30%, rgba(225,6,0,0.15), transparent 65%)',
      }}/>
      <LogoConcept1 size={size * 0.72} />
    </div>
  );
}

export function LogoWordmark({ size = 'md', showTagline = true }) {
  const s = size === 'sm' ? 28 : size === 'lg' ? 48 : 36;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: s * 0.28 }}>
      <AppIcon size={s} />
      <div>
        <div style={{
          fontSize: s * 0.5, fontWeight: 900,
          letterSpacing: '-0.03em',
          lineHeight: 1.1,
          background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.8) 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>SwasthPe</div>
        {showTagline && (
          <div style={{
            fontSize: s * 0.21, fontWeight: 700,
            letterSpacing: '0.1em',
            color: '#E10600',
            lineHeight: 1,
          }}>HEALTH · FINTECH</div>
        )}
      </div>
    </div>
  );
}

export default function LogoShowcase() {
  const concepts = [
    {
      id: 1,
      name: 'S + Shield + Growth Arrow',
      tag: '⭐ Recommended Primary',
      desc: 'Bold S letterform rising through a medical shield — combines Health, Protection, Fintech Growth and Blockchain geometry into a single mark.',
      meaning: [
        { icon: '🔤', label: '"S"', detail: 'SwasthPe brand identity' },
        { icon: '📈', label: 'Rising line', detail: 'Insurance growth (Bitcoin-style)' },
        { icon: '🛡️', label: 'Shield', detail: 'Protection & trust' },
        { icon: '⬡', label: 'Angular cuts', detail: 'Blockchain geometry' },
      ],
      Component: LogoConcept1,
      tagColor: 'var(--amber)',
    },
    {
      id: 2,
      name: 'Medical Cross · Blockchain Nodes',
      tag: 'Web3 Identity',
      desc: 'A medical plus symbol constructed from interconnected blockchain nodes, with glowing center — ideal for the token/chain-facing identity.',
      meaning: [
        { icon: '➕', label: 'Plus cross', detail: 'Medical universal symbol' },
        { icon: '🔵', label: 'Nodes', detail: 'Distributed blockchain network' },
        { icon: '🔴', label: 'Center glow', detail: 'SwasthPe as the core hub' },
        { icon: '🕸️', label: 'Lines', detail: 'Peer-to-peer trust' },
      ],
      Component: LogoConcept2,
      tagColor: '#38BDF8',
    },
    {
      id: 3,
      name: 'Coin + Heartbeat + Uptrend',
      tag: 'Token Identity',
      desc: 'A coin circle containing an ECG heartbeat line that transitions into a rising growth arrow — perfectly captures Health → Value → Growth.',
      meaning: [
        { icon: '🪙', label: 'Coin outline', detail: 'SwasthCoin / token identity' },
        { icon: '💓', label: 'Heartbeat', detail: 'Health monitoring, life' },
        { icon: '↗', label: 'Uptrend arrow', detail: 'Wealth growth over time' },
        { icon: '〰️', label: 'ECG morph', detail: 'Health-to-wealth transition' },
      ],
      Component: LogoConcept3,
      tagColor: 'var(--green)',
    },
  ];

  return (
    <div style={{ padding: '16px 16px calc(var(--nav-height) + 24px)' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>

        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 22, fontWeight: 900, marginBottom: 4, letterSpacing: '-0.5px' }}>
            SwasthPe Logo Concepts
          </h1>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            Three distinct identity directions — each encodes a different brand story
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 16, marginBottom: 28,
        }}>
          {concepts.map(c => (
            <div key={c.id} style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 22, padding: 20,
              transition: 'all 0.28s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'rgba(225,6,0,0.35)';
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 12px 40px rgba(225,6,0,0.12)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <span style={{
                  fontSize: 10, fontWeight: 800, letterSpacing: '0.8px',
                  color: c.tagColor,
                  background: `${c.tagColor}18`,
                  border: `1px solid ${c.tagColor}30`,
                  borderRadius: 6, padding: '3px 8px',
                }}>
                  {c.tag}
                </span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>0{c.id}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
                <div style={{
                  width: 120, height: 120,
                  background: '#0E0E0E',
                  borderRadius: 24,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: '1px solid rgba(255,255,255,0.08)',
                  position: 'relative', overflow: 'hidden',
                }}>
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'radial-gradient(circle at 65% 35%, rgba(225,6,0,0.12), transparent 60%)',
                  }}/>
                  <c.Component size={80} />
                </div>
              </div>

              <h3 style={{ fontSize: 14, fontWeight: 800, marginBottom: 6 }}>{c.name}</h3>
              <p style={{ fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 16 }}>
                {c.desc}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                {c.meaning.map(m => (
                  <div key={m.label} style={{
                    display: 'flex', gap: 8, alignItems: 'center',
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: 8, padding: '6px 10px',
                  }}>
                    <span style={{ fontSize: 14, flexShrink: 0 }}>{m.icon}</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-primary)', flexShrink: 0 }}>{m.label}</span>
                    <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{m.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
          borderRadius: 20, padding: 20, marginBottom: 20,
        }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>App Icon Variants</h3>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'flex-end' }}>
            {[72, 56, 44, 32, 24].map(s => (
              <div key={s} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <AppIcon size={s} />
                <span style={{ fontSize: 9, color: 'var(--text-muted)' }}>{s}px</span>
              </div>
            ))}
            <div style={{
              marginLeft: 16, padding: '12px 16px',
              background: 'var(--bg-main)', borderRadius: 14,
            }}>
              <div style={{ marginBottom: 10 }}>
                <LogoWordmark size="lg" />
              </div>
              <div style={{ marginBottom: 10 }}>
                <LogoWordmark size="md" />
              </div>
              <LogoWordmark size="sm" showTagline={false} />
            </div>
          </div>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12,
        }}>
          {[
            { bg: '#0E0E0E', label: 'Dark Background', contrast: 'white' },
            { bg: '#151515', label: 'Surface Background', contrast: 'white' },
            { bg: '#FFFFFF', label: 'Light / Print', contrast: '#0E0E0E' },
            { bg: '#E10600', label: 'Brand Red', contrast: 'white' },
          ].map(v => (
            <div key={v.label} style={{
              background: v.bg, borderRadius: 16, padding: 16,
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
              border: '1px solid rgba(255,255,255,0.06)',
            }}>
              <LogoConcept1 size={56} />
              <span style={{ fontSize: 10, color: v.contrast === 'white' ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)' }}>
                {v.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
