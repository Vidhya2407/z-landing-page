import { useState, useEffect, useRef } from 'react';

const IS_INSURED = true;

function EVTOLIcon() {
  return (
    <svg viewBox="0 0 120 80" width="120" height="80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g opacity="0.9">
        <ellipse cx="60" cy="44" rx="28" ry="7" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
        <path d="M32 44 Q60 30 88 44" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
        <path d="M44 44 Q60 36 76 44" stroke="rgba(255,255,255,0.8)" strokeWidth="2" strokeLinecap="round" fill="none"/>
        <rect x="53" y="40" width="14" height="8" rx="4" fill="rgba(255,255,255,0.15)" stroke="white" strokeWidth="1.2"/>
        <path d="M60 44 L60 52" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
        <rect x="55" y="52" width="10" height="3" rx="1.5" fill="rgba(255,255,255,0.3)"/>
        <line x1="36" y1="44" x2="20" y2="40" stroke="white" strokeWidth="1" strokeLinecap="round"/>
        <circle cx="18" cy="39" r="4" stroke="rgba(255,77,109,0.8)" strokeWidth="1.2" fill="rgba(255,77,109,0.1)"/>
        <line x1="18" y1="35" x2="18" y2="43" stroke="rgba(255,77,109,0.7)" strokeWidth="0.8"/>
        <line x1="14" y1="39" x2="22" y2="39" stroke="rgba(255,77,109,0.7)" strokeWidth="0.8"/>
        <line x1="84" y1="44" x2="100" y2="40" stroke="white" strokeWidth="1" strokeLinecap="round"/>
        <circle cx="102" cy="39" r="4" stroke="rgba(255,77,109,0.8)" strokeWidth="1.2" fill="rgba(255,77,109,0.1)"/>
        <line x1="102" y1="35" x2="102" y2="43" stroke="rgba(255,77,109,0.7)" strokeWidth="0.8"/>
        <line x1="98" y1="39" x2="106" y2="39" stroke="rgba(255,77,109,0.7)" strokeWidth="0.8"/>
        <line x1="42" y1="44" x2="28" y2="40" stroke="rgba(255,255,255,0.6)" strokeWidth="0.8" strokeLinecap="round"/>
        <circle cx="26" cy="39" r="3" stroke="rgba(255,255,255,0.4)" strokeWidth="1" fill="rgba(255,255,255,0.05)"/>
        <line x1="78" y1="44" x2="92" y2="40" stroke="rgba(255,255,255,0.6)" strokeWidth="0.8" strokeLinecap="round"/>
        <circle cx="94" cy="39" r="3" stroke="rgba(255,255,255,0.4)" strokeWidth="1" fill="rgba(255,255,255,0.05)"/>
        <circle cx="60" cy="40" r="2" fill="rgba(225,6,0,0.9)"/>
        <circle cx="60" cy="40" r="4" fill="rgba(225,6,0,0.2)"/>
      </g>
    </svg>
  );
}

function AmbulanceIcon() {
  return (
    <svg viewBox="0 0 80 56" width="80" height="56" fill="none">
      <rect x="4" y="20" width="52" height="28" rx="4" fill="rgba(255,255,255,0.08)" stroke="white" strokeWidth="1.2"/>
      <rect x="4" y="20" width="20" height="28" rx="4" fill="rgba(225,6,0,0.15)" stroke="rgba(225,6,0,0.5)" strokeWidth="1"/>
      <path d="M56 32 L68 32 L72 38 L72 48 H56 V32Z" fill="rgba(255,255,255,0.06)" stroke="white" strokeWidth="1.2"/>
      <line x1="20" y1="30" x2="20" y2="38" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      <line x1="16" y1="34" x2="24" y2="34" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="20" cy="52" r="4" fill="rgba(255,255,255,0.3)" stroke="white" strokeWidth="1.2"/>
      <circle cx="20" cy="52" r="2" fill="white"/>
      <circle cx="60" cy="52" r="4" fill="rgba(255,255,255,0.3)" stroke="white" strokeWidth="1.2"/>
      <circle cx="60" cy="52" r="2" fill="white"/>
      <rect x="58" y="22" width="10" height="6" rx="2" fill="rgba(255,179,0,0.3)" stroke="rgba(255,179,0,0.6)" strokeWidth="0.8"/>
    </svg>
  );
}

function CountdownTimer({ seconds, total }) {
  const pct = seconds / total;
  const r = 28, circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct);
  return (
    <div style={{ position: 'relative', width: 70, height: 70 }}>
      <svg width="70" height="70" viewBox="0 0 70 70" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="35" cy="35" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4"/>
        <circle cx="35" cy="35" r={r} fill="none" stroke="#FF4D6D" strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s linear' }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{ fontSize: 18, fontWeight: 900, lineHeight: 1 }}>{seconds}</span>
        <span style={{ fontSize: 8, color: 'var(--text-muted)', marginTop: 1 }}>SEC</span>
      </div>
    </div>
  );
}

function MapView({ mode, confirmed }) {
  const [routeDrawn, setRouteDrawn] = useState(false);
  useEffect(() => {
    if (confirmed) setTimeout(() => setRouteDrawn(true), 600);
    else setRouteDrawn(false);
  }, [confirmed]);

  return (
    <div style={{
      background: 'var(--bg-surface)',
      borderRadius: 18, border: '1px solid var(--border)',
      overflow: 'hidden', position: 'relative', height: '100%', minHeight: 280,
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: `
          repeating-linear-gradient(0deg, transparent, transparent 24px, rgba(255,255,255,0.025) 24px, rgba(255,255,255,0.025) 25px),
          repeating-linear-gradient(90deg, transparent, transparent 24px, rgba(255,255,255,0.025) 24px, rgba(255,255,255,0.025) 25px)
        `,
      }}/>

      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 50% 110%, rgba(225,6,0,0.08) 0%, transparent 60%)',
      }}/>

      {[
        { top: '22%', left: '20%', label: 'AIIMS' },
        { top: '55%', left: '65%', label: 'Max' },
        { top: '30%', left: '70%', label: 'Apollo' },
      ].map((h, i) => (
        <div key={i} style={{
          position: 'absolute', top: h.top, left: h.left,
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          animation: `slide-up 0.4s ${i * 0.12}s both`,
        }}>
          <div style={{
            background: 'rgba(21,21,21,0.9)', border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: 6, padding: '3px 7px', fontSize: 9, fontWeight: 600,
            color: 'white', marginBottom: 3, whiteSpace: 'nowrap',
          }}>🏥 {h.label}</div>
          <div style={{
            width: 10, height: 10, borderRadius: '50% 50% 50% 0',
            background: 'var(--critical)', transform: 'rotate(-45deg)',
          }}/>
        </div>
      ))}

      <div style={{
        position: 'absolute', top: '50%', left: '42%',
        transform: 'translate(-50%, -50%)',
      }}>
        <div style={{
          width: 16, height: 16, borderRadius: '50%',
          background: '#38BDF8',
          boxShadow: '0 0 0 8px rgba(56,189,248,0.2), 0 0 0 18px rgba(56,189,248,0.08)',
        }}/>
      </div>

      {confirmed && mode && (
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} viewBox="0 0 400 300" preserveAspectRatio="none">
          <defs>
            <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#E10600"/>
              <stop offset="100%" stopColor="#FF4D6D"/>
            </linearGradient>
            <filter id="routeGlow">
              <feGaussianBlur stdDeviation="2" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          {routeDrawn && (
            <>
              <path
                d={mode === 'road'
                  ? "M168 150 Q180 130 200 120 Q230 108 260 88"
                  : "M168 150 Q200 100 260 66"}
                fill="none" stroke="url(#routeGrad)" strokeWidth="2.5"
                strokeLinecap="round" strokeDasharray="6 4"
                filter="url(#routeGlow)"
                style={{ animation: 'fade-in 0.8s ease' }}
              />
              <circle cx="260" cy={mode === 'road' ? 88 : 66} r="6"
                fill={mode === 'air' ? '#a78bfa' : 'var(--primary)'}
                style={{ animation: 'pulse-glow 1.5s infinite' }}
              />
            </>
          )}
        </svg>
      )}

      {confirmed && mode && (
        <div style={{
          position: 'absolute', top: 10, left: 10,
          background: 'rgba(255,23,68,0.12)', border: '1px solid rgba(255,23,68,0.3)',
          borderRadius: 8, padding: '5px 10px',
          fontSize: 10, color: 'var(--critical)', fontWeight: 700,
          animation: 'fade-in 0.5s ease',
        }}>
          {mode === 'air' ? '✈ AIR ROUTE ACTIVE' : '🚑 ROAD ROUTE ACTIVE'}
        </div>
      )}

      <div style={{
        position: 'absolute', bottom: 10, right: 10,
        background: 'rgba(14,14,14,0.85)', border: '1px solid var(--border)',
        borderRadius: 8, padding: '5px 10px', fontSize: 10, color: 'var(--text-muted)',
      }}>📍 New Delhi, India</div>
    </div>
  );
}

function EmergencyCard({ type, selected, onSelect, confirmed, eta }) {
  const isAir = type === 'air';

  const cardContent = isAir ? {
    icon: <EVTOLIcon />,
    title: 'Air Ambulance',
    subtitle: 'eVTOL Medical Evacuation',
    eta: '12 min',
    price: IS_INSURED ? 'Covered ✓' : '₹24,999+',
    tag: 'PREMIUM',
    tagColor: '#a78bfa',
    features: ['Advanced Life Support', 'ICU-Grade Equipment', 'Specialist Onboard', 'Priority Airspace'],
    accent: 'rgba(167,139,250,0.15)',
    border: selected ? 'rgba(167,139,250,0.6)' : 'rgba(167,139,250,0.2)',
    glowColor: 'rgba(167,139,250,0.3)',
  } : {
    icon: <AmbulanceIcon />,
    title: 'Road Ambulance',
    subtitle: '24/7 Emergency Response',
    eta: '8 min',
    price: IS_INSURED ? 'Covered ✓' : '₹4,999',
    tag: 'STANDARD',
    tagColor: 'var(--green)',
    features: ['Basic Life Support', 'Paramedic Onboard', 'GPS Tracked', 'Nearest Hospital'],
    accent: 'rgba(225,6,0,0.08)',
    border: selected ? 'rgba(225,6,0,0.6)' : 'rgba(225,6,0,0.2)',
    glowColor: 'rgba(225,6,0,0.2)',
  };

  return (
    <div
      onClick={() => !confirmed && onSelect(type)}
      style={{
        background: selected
          ? `linear-gradient(135deg, ${cardContent.accent} 0%, rgba(21,21,21,0.97) 100%)`
          : 'rgba(255,255,255,0.03)',
        border: `1.5px solid ${cardContent.border}`,
        borderRadius: 20,
        padding: 18,
        cursor: confirmed ? 'default' : 'pointer',
        transition: 'all 0.28s cubic-bezier(0.4,0,0.2,1)',
        boxShadow: selected ? `0 0 28px ${cardContent.glowColor}` : 'none',
        transform: selected ? 'scale(1.01)' : 'scale(1)',
        position: 'relative',
        overflow: 'hidden',
        animation: isAir ? 'slide-up 0.35s 0.1s both' : 'slide-up 0.35s both',
        flex: 1,
        minWidth: 0,
      }}
    >
      {selected && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 2,
          background: isAir
            ? 'linear-gradient(90deg, #a78bfa, #c4b5fd)'
            : 'linear-gradient(90deg, #E10600, #FF4D6D)',
        }}/>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
        <div style={{
          background: isAir ? 'rgba(167,139,250,0.1)' : 'rgba(225,6,0,0.1)',
          border: `1px solid ${isAir ? 'rgba(167,139,250,0.2)' : 'rgba(225,6,0,0.2)'}`,
          borderRadius: 14, padding: '10px 14px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {cardContent.icon}
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{
            fontSize: 9, fontWeight: 800, letterSpacing: '1px',
            color: cardContent.tagColor,
            background: `${cardContent.tagColor}18`,
            border: `1px solid ${cardContent.tagColor}30`,
            borderRadius: 6, padding: '3px 8px', display: 'block', marginBottom: 6,
          }}>{cardContent.tag}</span>
          {selected && confirmed && (
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <CountdownTimer seconds={eta} total={isAir ? 12 * 60 : 8 * 60} />
            </div>
          )}
        </div>
      </div>

      <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 3 }}>{cardContent.title}</h3>
      <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 12 }}>{cardContent.subtitle}</p>

      <div style={{ display: 'flex', gap: 12, marginBottom: 14 }}>
        <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: '8px 12px', flex: 1 }}>
          <p style={{ fontSize: 9, color: 'var(--text-muted)', marginBottom: 2 }}>EST. ARRIVAL</p>
          <p style={{ fontSize: 16, fontWeight: 800, color: isAir ? '#a78bfa' : 'var(--primary)' }}>
            {cardContent.eta}
          </p>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: '8px 12px', flex: 1 }}>
          <p style={{ fontSize: 9, color: 'var(--text-muted)', marginBottom: 2 }}>COST</p>
          <p style={{ fontSize: 14, fontWeight: 800, color: IS_INSURED ? 'var(--green)' : 'white' }}>
            {cardContent.price}
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 14 }}>
        {cardContent.features.map((f) => (
          <div key={f} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <div style={{
              width: 4, height: 4, borderRadius: '50%',
              background: isAir ? '#a78bfa' : 'var(--primary)', flexShrink: 0,
            }}/>
            <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{f}</span>
          </div>
        ))}
      </div>

      {IS_INSURED && (
        <div style={{
          background: 'rgba(0,200,83,0.08)', border: '1px solid rgba(0,200,83,0.2)',
          borderRadius: 8, padding: '6px 10px', marginBottom: 12,
          fontSize: 11, color: 'var(--green)', fontWeight: 600,
        }}>
          ✅ Covered under SwasthShield Gold Plan
        </div>
      )}

      <button
        onClick={(e) => { e.stopPropagation(); onSelect(type); }}
        className={selected ? 'btn-primary' : 'btn-ghost'}
        style={{
          width: '100%', fontSize: 13,
          background: selected
            ? (isAir ? 'linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%)' : 'var(--primary-gradient)')
            : undefined,
        }}
      >
        {selected ? (isAir ? '✈ Confirm Air Evac' : '🚑 Confirm Dispatch') : `Select ${cardContent.title}`}
      </button>
    </div>
  );
}

const HOSPITALS = [
  { name: 'AIIMS Delhi',       dist: 1.2, avail: 'high',   beds: 42, eta: '4 min',  type: 'Government',  top: '18%', left: '22%' },
  { name: 'Apollo Spectra',    dist: 2.1, avail: 'high',   beds: 18, eta: '6 min',  type: 'Private',     top: '28%', left: '68%' },
  { name: 'Max Super Spec',    dist: 3.4, avail: 'medium', beds: 7,  eta: '9 min',  type: 'Private',     top: '55%', left: '62%' },
  { name: 'Fortis Hospital',   dist: 4.1, avail: 'medium', beds: 11, eta: '11 min', type: 'Private',     top: '62%', left: '30%' },
  { name: 'Safdarjung',        dist: 5.0, avail: 'low',    beds: 3,  eta: '13 min', type: 'Government',  top: '40%', left: '44%' },
];

const availColor = { high: '#00C853', medium: '#FFB300', low: '#FF1744' };
const availLabel = { high: '● High Availability', medium: '● Moderate', low: '● Limited Beds' };

function HospitalHeatmap() {
  const [selected, setSelected] = useState(null);

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
      borderRadius: 20, padding: 16, marginBottom: 14,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div>
          <p style={{ fontSize: 14, fontWeight: 800 }}>🏥 Hospital Network Heatmap</p>
          <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>Nearest partner hospitals · Live availability</p>
        </div>
        <span style={{
          fontSize: 10, fontWeight: 700, color: 'var(--green)',
          background: 'rgba(0,200,83,0.1)', border: '1px solid rgba(0,200,83,0.2)',
          borderRadius: 8, padding: '3px 8px',
        }}>LIVE</span>
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <div style={{
          flex: '1 1 260px', position: 'relative',
          background: `
            repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(255,255,255,0.02) 20px, rgba(255,255,255,0.02) 21px),
            repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(255,255,255,0.02) 20px, rgba(255,255,255,0.02) 21px)
          `,
          borderRadius: 14, minHeight: 200, overflow: 'hidden',
          border: '1px solid rgba(255,255,255,0.05)',
        }}>
          <div style={{
            position: 'absolute', top: '48%', left: '44%', transform: 'translate(-50%,-50%)',
            zIndex: 3,
          }}>
            <div style={{
              width: 14, height: 14, borderRadius: '50%',
              background: '#38BDF8',
              boxShadow: '0 0 0 8px rgba(56,189,248,0.15), 0 0 0 18px rgba(56,189,248,0.06)',
            }}/>
          </div>
          <div style={{
            position: 'absolute', top: '48%', left: '44%', transform: 'translate(-50%,-50%)',
            width: 180, height: 180, borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(225,6,0,0.04) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}/>
          {HOSPITALS.map((h, i) => (
            <div
              key={h.name}
              onClick={() => setSelected(selected === i ? null : i)}
              style={{
                position: 'absolute', top: h.top, left: h.left,
                zIndex: 2, cursor: 'pointer',
                animation: `slide-up 0.3s ${i * 0.08}s both`,
              }}
            >
              <div style={{
                background: selected === i ? `${availColor[h.avail]}22` : 'rgba(21,21,21,0.92)',
                border: `1.5px solid ${selected === i ? availColor[h.avail] : availColor[h.avail] + '60'}`,
                borderRadius: 8, padding: '4px 8px',
                fontSize: 9, fontWeight: 700, color: availColor[h.avail],
                whiteSpace: 'nowrap', marginBottom: 3,
                boxShadow: selected === i ? `0 0 10px ${availColor[h.avail]}44` : 'none',
                transition: 'all 0.2s ease',
              }}>🏥 {h.name}</div>
              <div style={{
                width: 10, height: 10, borderRadius: '50% 50% 50% 0',
                background: availColor[h.avail],
                transform: 'rotate(-45deg)', margin: '0 auto',
                boxShadow: `0 0 6px ${availColor[h.avail]}88`,
                animation: 'pulse-glow 2s ease-in-out infinite',
              }}/>
            </div>
          ))}
        </div>

        <div style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {HOSPITALS.map((h, i) => (
            <div
              key={h.name}
              onClick={() => setSelected(selected === i ? null : i)}
              style={{
                padding: '10px 12px', borderRadius: 12, cursor: 'pointer',
                background: selected === i ? `${availColor[h.avail]}12` : 'rgba(255,255,255,0.02)',
                border: `1px solid ${selected === i ? availColor[h.avail] + '50' : 'var(--border)'}`,
                transition: 'all 0.2s ease',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 12, fontWeight: 700, lineHeight: 1.2 }}>{h.name}</p>
                  <p style={{ fontSize: 10, color: availColor[h.avail], fontWeight: 600 }}>{availLabel[h.avail]}</p>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0, marginLeft: 8 }}>
                  <p style={{ fontSize: 12, fontWeight: 800, color: 'var(--primary)' }}>{h.eta}</p>
                  <p style={{ fontSize: 9, color: 'var(--text-muted)' }}>{h.dist} km · {h.beds} beds</p>
                </div>
              </div>
              {selected === i && (
                <div style={{ marginTop: 8, animation: 'slide-up 0.2s ease' }}>
                  <div style={{ height: 1, background: 'var(--border)', marginBottom: 6 }}/>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <span style={{ fontSize: 9, background: 'rgba(255,255,255,0.06)', borderRadius: 4, padding: '2px 6px', color: 'var(--text-muted)' }}>{h.type}</span>
                    <span style={{ fontSize: 9, background: `${availColor[h.avail]}18`, borderRadius: 4, padding: '2px 6px', color: availColor[h.avail], fontWeight: 600 }}>SwasthPe Partner</span>
                  </div>
                </div>
              )}
            </div>
          ))}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 4 }}>
            {Object.entries(availColor).map(([k, c]) => (
              <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: c }}/>
                <span style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'capitalize' }}>{k}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EmergencySOS() {
  const [sosActive, setSosActive] = useState(false);
  const [countdown, setCountdown] = useState(null);
  const [selectedMode, setSelectedMode] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [etaSeconds, setEtaSeconds] = useState(0);
  const [showRipple, setShowRipple] = useState(false);
  const countRef = useRef(null);
  const etaRef = useRef(null);

  const triggerSOS = () => {
    let c = 3;
    setCountdown(c);
    countRef.current = setInterval(() => {
      c -= 1;
      if (c <= 0) {
        clearInterval(countRef.current);
        setCountdown(null);
        setSosActive(true);
        setShowRipple(true);
        setTimeout(() => setShowRipple(false), 800);
      } else setCountdown(c);
    }, 1000);
  };

  const cancelSOS = () => {
    clearInterval(countRef.current);
    clearInterval(etaRef.current);
    setSosActive(false);
    setCountdown(null);
    setSelectedMode(null);
    setConfirmed(false);
    setEtaSeconds(0);
  };

  const confirmDispatch = (mode) => {
    setSelectedMode(mode);
    if (!confirmed) {
      const total = mode === 'air' ? 12 * 60 : 8 * 60;
      setEtaSeconds(total);
      setConfirmed(true);
      setShowRipple(true);
      setTimeout(() => setShowRipple(false), 600);
      etaRef.current = setInterval(() => {
        setEtaSeconds(prev => {
          if (prev <= 1) { clearInterval(etaRef.current); return 0; }
          return prev - 1;
        });
      }, 1000);
    }
  };

  useEffect(() => () => { clearInterval(countRef.current); clearInterval(etaRef.current); }, []);

  const etaMins = Math.floor(etaSeconds / 60);
  const etaSecs = etaSeconds % 60;

  return (
    <div style={{
      minHeight: 'calc(100dvh - var(--header-height))',
      background: 'var(--bg-main)',
      padding: '16px 16px calc(var(--nav-height) + 20px)',
      position: 'relative',
    }}>
      {showRipple && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 300,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          pointerEvents: 'none',
        }}>
          <div style={{
            width: 200, height: 200, borderRadius: '50%',
            background: 'rgba(225,6,0,0.15)',
            animation: 'rippleOut 0.7s ease forwards',
          }}/>
          <style>{`@keyframes rippleOut { to { transform: scale(6); opacity: 0; } }`}</style>
        </div>
      )}

      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <h1 style={{ fontSize: 20, fontWeight: 800, marginBottom: 2 }}>
            {confirmed ? '🚨 Emergency Dispatched' : '🚨 Emergency Response'}
          </h1>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
            {confirmed
              ? `${selectedMode === 'air' ? 'Air Evacuation' : 'Road Ambulance'} en route`
              : 'Select emergency type and confirm dispatch'}
          </p>
        </div>

        {!sosActive ? (
          <div style={{ textAlign: 'center', marginBottom: 28, padding: '20px 0' }}>
            <div style={{ position: 'relative', display: 'inline-block', marginBottom: 20 }}>
              <div style={{
                position: 'absolute', inset: -24,
                borderRadius: '50%',
                background: 'rgba(225,6,0,0.05)',
                animation: 'pulse-glow 2s ease-in-out infinite',
              }}/>
              <div style={{
                position: 'absolute', inset: -12,
                borderRadius: '50%',
                background: 'rgba(225,6,0,0.08)',
                animation: 'pulse-glow 2s 0.4s ease-in-out infinite',
              }}/>
              <button
                onClick={triggerSOS}
                disabled={countdown !== null}
                style={{
                  width: 160, height: 160, borderRadius: '50%',
                  background: countdown !== null
                    ? 'rgba(180,0,0,0.9)'
                    : 'var(--primary-gradient)',
                  border: 'none', cursor: countdown !== null ? 'not-allowed' : 'pointer',
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center', gap: 4,
                  position: 'relative', zIndex: 1,
                  animation: 'pulse-glow 1.8s ease-in-out infinite',
                  transition: 'transform 0.2s ease',
                  boxShadow: '0 0 0 16px rgba(225,6,0,0.1), 0 0 0 32px rgba(225,6,0,0.05)',
                }}
              >
                <span style={{ fontSize: 44 }}>🆘</span>
                <span style={{ fontSize: 15, fontWeight: 900, color: 'white', letterSpacing: '2px' }}>
                  {countdown !== null ? countdown : 'SOS'}
                </span>
                {countdown !== null && (
                  <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.7)' }}>Tap to cancel</span>
                )}
              </button>
            </div>
            {countdown === null && (
              <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                Press to activate emergency protocol
              </p>
            )}
          </div>
        ) : (
          <>
            <div style={{
              display: 'flex',
              gap: 16,
              flexWrap: 'wrap',
              marginBottom: 20,
            }}>
              <div style={{
                flex: '1 1 340px',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}>
                <EmergencyCard
                  type="road"
                  selected={selectedMode === 'road'}
                  onSelect={confirmDispatch}
                  confirmed={confirmed}
                  eta={confirmed && selectedMode === 'road' ? etaSeconds : 8 * 60}
                />
                <EmergencyCard
                  type="air"
                  selected={selectedMode === 'air'}
                  onSelect={confirmDispatch}
                  confirmed={confirmed}
                  eta={confirmed && selectedMode === 'air' ? etaSeconds : 12 * 60}
                />
              </div>

              <div style={{ flex: '1 1 300px', minHeight: 400 }}>
                <MapView mode={selectedMode} confirmed={confirmed} />
                {confirmed && (
                  <div style={{
                    marginTop: 12,
                    background: 'rgba(225,6,0,0.08)', border: '1px solid rgba(225,6,0,0.25)',
                    borderRadius: 14, padding: '14px 16px',
                    animation: 'slide-up 0.4s ease',
                  }}>
                    <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                      <div style={{
                        width: 44, height: 44, borderRadius: '50%',
                        background: 'var(--primary)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        animation: 'pulse-glow 1.5s infinite', flexShrink: 0, fontSize: 20,
                      }}>
                        {selectedMode === 'air' ? '✈' : '🚑'}
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: 14, fontWeight: 700 }}>
                          {selectedMode === 'air' ? 'Air Unit Alpha' : 'Unit MH02-1234'} Dispatched
                        </p>
                        <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
                          {selectedMode === 'air' ? 'Pilot: Capt. Arora' : 'Paramedic: Ravi Kumar'} · Live tracking active
                        </p>
                      </div>
                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>ETA</p>
                        <p style={{ fontSize: 20, fontWeight: 900, color: 'var(--primary)', fontVariantNumeric: 'tabular-nums' }}>
                          {etaMins}:{String(etaSecs).padStart(2, '0')}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
              {!confirmed && (
                <p style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center' }}>
                  Select a rescue option above to confirm dispatch
                </p>
              )}
              <button onClick={cancelSOS} className="btn-ghost" style={{ fontSize: 13 }}>
                ✕ Cancel Emergency
              </button>
            </div>
          </>
        )}

        {!sosActive && (
          <div style={{ marginTop: 8 }}>
            <HospitalHeatmap />
            <div style={{ display: 'flex', gap: 10, marginBottom: 14, marginTop: 14 }}>
              {[
                { icon: '🚑', label: 'Ambulance', number: '108' },
                { icon: '👮', label: 'Police', number: '100' },
                { icon: '🚒', label: 'Fire', number: '101' },
                { icon: '🆘', label: 'Women', number: '1091' },
              ].map((c) => (
                <a key={c.number} href={`tel:${c.number}`} style={{
                  flex: 1, background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--border)', borderRadius: 14,
                  padding: '12px 8px', textAlign: 'center',
                  transition: 'all 0.2s ease', textDecoration: 'none',
                  display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'center',
                }}>
                  <span style={{ fontSize: 22 }}>{c.icon}</span>
                  <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{c.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 800, color: 'var(--primary)' }}>{c.number}</span>
                </a>
              ))}
            </div>

            <div className="glass-card" style={{
              padding: 16,
              background: IS_INSURED ? 'rgba(0,200,83,0.05)' : 'rgba(255,179,0,0.05)',
              border: `1px solid ${IS_INSURED ? 'rgba(0,200,83,0.2)' : 'rgba(255,179,0,0.2)'}`,
            }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: 24 }}>{IS_INSURED ? '🛡️' : '⚠️'}</span>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 700, color: IS_INSURED ? 'var(--green)' : 'var(--amber)' }}>
                    {IS_INSURED ? 'SwasthShield Gold — Fully Covered' : 'Not Insured — Out-of-Pocket Rates Apply'}
                  </p>
                  <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    {IS_INSURED
                      ? 'Road & Air Ambulance covered up to ₹5L per incident'
                      : 'Road: ₹4,999 · Air Evacuation: ₹24,999+ (distance-based)'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
