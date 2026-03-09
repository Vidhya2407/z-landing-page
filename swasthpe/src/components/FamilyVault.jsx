import { useState } from 'react';

const MEMBERS = [
  {
    id: 'self',
    name: 'Rahul Kumar',
    relation: 'Self',
    age: 32,
    blood: 'O+',
    score: 78,
    plan: 'Swasth Gold',
    status: 'active',
    avatar: 'R',
    avatarColor: '#E10600',
    conditions: [],
    covered: true,
  },
  {
    id: 'spouse',
    name: 'Priya Kumar',
    relation: 'Spouse',
    age: 29,
    blood: 'A+',
    score: 85,
    plan: 'Swasth Gold',
    status: 'active',
    avatar: 'P',
    avatarColor: '#FF4D6D',
    conditions: [],
    covered: true,
  },
  {
    id: 'son',
    name: 'Aryan Kumar',
    relation: 'Child',
    age: 7,
    blood: 'O+',
    score: 92,
    plan: 'Child Protection',
    status: 'active',
    avatar: 'A',
    avatarColor: '#00C853',
    conditions: [],
    covered: true,
  },
  {
    id: 'father',
    name: 'Suresh Kumar',
    relation: 'Parent',
    age: 61,
    blood: 'B+',
    score: 62,
    plan: 'Senior Shield',
    status: 'needs-attention',
    avatar: 'S',
    avatarColor: '#FFB300',
    conditions: ['Hypertension', 'Diabetes Type 2'],
    covered: true,
  },
];

const TOTAL_COVER = '₹1.3 Cr';
const FAMILY_PREMIUM = '₹4,200 / month';

function ScoreMini({ score }) {
  const color = score >= 85 ? '#00C853' : score >= 70 ? '#FFB300' : '#FF1744';
  const r = 14, circ = 2 * Math.PI * r;
  const offset = circ * (1 - score / 100);
  return (
    <div style={{ position: 'relative', width: 34, height: 34, flexShrink: 0 }}>
      <svg width="34" height="34" viewBox="0 0 34 34" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="17" cy="17" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3"/>
        <circle cx="17" cy="17" r={r} fill="none" stroke={color} strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 9, fontWeight: 800, color,
      }}>{score}</div>
    </div>
  );
}

function MemberCard({ member, onClick, selected }) {
  const scoreColor = member.score >= 85 ? '#00C853' : member.score >= 70 ? '#FFB300' : '#FF1744';
  const statusColor = member.status === 'active' ? 'var(--green)' : 'var(--amber)';

  return (
    <div
      onClick={() => onClick(member)}
      style={{
        background: selected
          ? `linear-gradient(145deg, ${member.avatarColor}12 0%, rgba(21,21,21,0.97) 100%)`
          : 'rgba(255,255,255,0.03)',
        border: `1.5px solid ${selected ? member.avatarColor + '50' : 'var(--border)'}`,
        borderRadius: 18,
        padding: 16,
        cursor: 'pointer',
        transition: 'all 0.25s cubic-bezier(0.4,0,0.2,1)',
        transform: selected ? 'translateY(-2px)' : 'none',
        boxShadow: selected ? `0 0 24px ${member.avatarColor}22` : 'none',
      }}
      onMouseEnter={e => { if (!selected) { e.currentTarget.style.borderColor = member.avatarColor + '30'; }}}
      onMouseLeave={e => { if (!selected) { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}}
    >
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        <div style={{
          width: 46, height: 46, borderRadius: '50%',
          background: `${member.avatarColor}20`,
          border: `2px solid ${member.avatarColor}50`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18, fontWeight: 800, color: member.avatarColor,
          flexShrink: 0,
        }}>{member.avatar}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.2 }}>{member.name}</p>
            <ScoreMini score={member.score} />
          </div>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>
            {member.relation} · {member.age}y · {member.blood}
          </p>
        </div>
      </div>

      <div style={{ marginTop: 12, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        <span style={{
          fontSize: 10, fontWeight: 600,
          background: 'rgba(0,200,83,0.1)', color: 'var(--green)',
          border: '1px solid rgba(0,200,83,0.2)', borderRadius: 6, padding: '3px 8px',
        }}>✅ {member.plan}</span>
        {member.status === 'needs-attention' && (
          <span style={{
            fontSize: 10, fontWeight: 600,
            background: 'rgba(255,179,0,0.1)', color: 'var(--amber)',
            border: '1px solid rgba(255,179,0,0.2)', borderRadius: 6, padding: '3px 8px',
          }}>⚠️ Needs Attention</span>
        )}
      </div>

      {member.conditions.length > 0 && (
        <div style={{ marginTop: 8, display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {member.conditions.map(c => (
            <span key={c} style={{
              fontSize: 9, color: 'var(--amber)',
              background: 'rgba(255,179,0,0.08)', borderRadius: 4, padding: '2px 6px',
            }}>{c}</span>
          ))}
        </div>
      )}
    </div>
  );
}

function MemberDetail({ member }) {
  if (!member) return (
    <div style={{
      background: 'rgba(255,255,255,0.02)', border: '1px dashed var(--border)',
      borderRadius: 20, padding: 40, textAlign: 'center',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
      height: '100%', minHeight: 300,
    }}>
      <span style={{ fontSize: 40 }}>👨‍👩‍👧‍👦</span>
      <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>Select a member to view their health details</p>
    </div>
  );

  const scoreColor = member.score >= 85 ? '#00C853' : member.score >= 70 ? '#FFB300' : '#FF1744';

  return (
    <div style={{
      background: `linear-gradient(145deg, ${member.avatarColor}10 0%, rgba(21,21,21,0.98) 100%)`,
      border: `1px solid ${member.avatarColor}35`,
      borderRadius: 20, padding: 20,
      animation: 'slide-up 0.3s ease',
    }}>
      <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 20 }}>
        <div style={{
          width: 60, height: 60, borderRadius: '50%',
          background: `${member.avatarColor}25`, border: `2px solid ${member.avatarColor}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 24, fontWeight: 800, color: member.avatarColor,
        }}>{member.avatar}</div>
        <div>
          <h3 style={{ fontSize: 18, fontWeight: 800 }}>{member.name}</h3>
          <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            {member.relation} · {member.age} years · Blood Group: <strong style={{ color: 'white' }}>{member.blood}</strong>
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
        {[
          { label: 'SwasthScore™', value: member.score, unit: '/ 100', color: scoreColor },
          { label: 'Coverage', value: member.plan, unit: '', color: 'var(--green)' },
          { label: 'Status', value: member.status === 'active' ? 'Active' : '⚠️ Alert', unit: '', color: member.status === 'active' ? 'var(--green)' : 'var(--amber)' },
          { label: 'Insured', value: member.covered ? 'Yes ✓' : 'No ✗', unit: '', color: member.covered ? 'var(--green)' : 'var(--critical)' },
        ].map(s => (
          <div key={s.label} style={{
            background: 'rgba(255,255,255,0.04)', borderRadius: 12, padding: '12px 14px',
          }}>
            <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 3 }}>{s.label}</p>
            <p style={{ fontSize: 16, fontWeight: 800, color: s.color }}>{s.value}<span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 400 }}> {s.unit}</span></p>
          </div>
        ))}
      </div>

      {member.conditions.length > 0 && (
        <div style={{
          background: 'rgba(255,179,0,0.06)', border: '1px solid rgba(255,179,0,0.18)',
          borderRadius: 12, padding: '12px 14px', marginBottom: 14,
        }}>
          <p style={{ fontSize: 11, color: 'var(--amber)', fontWeight: 700, marginBottom: 6 }}>
            ⚠️ Pre-existing Conditions
          </p>
          {member.conditions.map(c => (
            <p key={c} style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 2 }}>
              • {c}
            </p>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', gap: 8 }}>
        <button className="btn-primary" style={{ flex: 1, fontSize: 12 }}>
          📋 View Health Card
        </button>
        <button className="btn-ghost" style={{ flex: 1, fontSize: 12 }}>
          🩺 Book Checkup
        </button>
      </div>
    </div>
  );
}

function FamilyHealthTree({ members, selected, onSelect }) {
  const cx = 200, cy = 180;
  const selfMember = members.find(m => m.id === 'self');
  const others = members.filter(m => m.id !== 'self');

  const positions = [
    { angle: -90, r: 100 },
    { angle: 0,   r: 100 },
    { angle: 90,  r: 100 },
    { angle: 180, r: 100 },
  ].slice(0, others.length);

  const getPos = (angle, r) => ({
    x: cx + r * Math.cos((angle * Math.PI) / 180),
    y: cy + r * Math.sin((angle * Math.PI) / 180),
  });

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
      borderRadius: 20, padding: 16, marginBottom: 20,
      display: 'flex', flexDirection: 'column', alignItems: 'center',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: 12 }}>
        <div>
          <p style={{ fontSize: 14, fontWeight: 800 }}>👨‍👩‍👧‍👦 Family Health Tree</p>
          <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>Tap a node to view member details</p>
        </div>
        <span style={{
          fontSize: 10, fontWeight: 700,
          color: 'var(--green)', background: 'rgba(0,200,83,0.1)',
          border: '1px solid rgba(0,200,83,0.2)',
          borderRadius: 8, padding: '3px 9px', alignSelf: 'flex-start',
        }}>All Covered ✓</span>
      </div>

      <svg width={400} height={360} viewBox="0 0 400 360" style={{ maxWidth: '100%', overflow: 'visible' }}>
        {others.map((member, i) => {
          const pos = getPos(positions[i].angle, positions[i].r);
          const isSelected = selected?.id === member.id;
          const scoreColor = member.score >= 85 ? '#00C853' : member.score >= 70 ? '#FFB300' : '#FF1744';
          return (
            <line key={`line-${member.id}`}
              x1={cx} y1={cy} x2={pos.x} y2={pos.y}
              stroke={isSelected ? member.avatarColor : 'rgba(255,255,255,0.1)'}
              strokeWidth={isSelected ? 2 : 1}
              strokeDasharray={isSelected ? 'none' : '4 3'}
              style={{ transition: 'all 0.3s ease' }}
            />
          );
        })}

        {selfMember && (() => {
          const isSelected = selected?.id === selfMember.id;
          return (
            <g key="self" style={{ cursor: 'pointer' }} onClick={() => onSelect(selfMember)}>
              <circle cx={cx} cy={cy} r={38}
                fill={isSelected ? `${selfMember.avatarColor}22` : 'rgba(255,255,255,0.04)'}
                stroke={selfMember.avatarColor}
                strokeWidth={isSelected ? 2.5 : 1.5}
                style={{ transition: 'all 0.3s ease' }}
              />
              {isSelected && <circle cx={cx} cy={cy} r={46} fill="none" stroke={selfMember.avatarColor} strokeWidth="1" strokeDasharray="4 3" opacity="0.4"/>}
              <text x={cx} y={cy - 6} textAnchor="middle" dominantBaseline="central"
                fontSize="18" fill={selfMember.avatarColor} fontWeight="800">{selfMember.avatar}</text>
              <text x={cx} y={cy + 14} textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.6)" fontWeight="600">Self</text>
              <text x={cx} y={cy + 26} textAnchor="middle" fontSize="9" fill="#FFB300" fontWeight="700">{selfMember.score}</text>
            </g>
          );
        })()}

        {others.map((member, i) => {
          const pos = getPos(positions[i].angle, positions[i].r);
          const isSelected = selected?.id === member.id;
          const scoreColor = member.score >= 85 ? '#00C853' : member.score >= 70 ? '#FFB300' : '#FF1744';
          const statusDot = member.status === 'needs-attention';
          return (
            <g key={member.id} style={{ cursor: 'pointer' }} onClick={() => onSelect(member)}>
              <circle cx={pos.x} cy={pos.y} r={30}
                fill={isSelected ? `${member.avatarColor}22` : 'rgba(255,255,255,0.03)'}
                stroke={isSelected ? member.avatarColor : member.avatarColor + '55'}
                strokeWidth={isSelected ? 2.5 : 1.5}
                style={{ transition: 'all 0.3s ease' }}
              />
              <text x={pos.x} y={pos.y - 5} textAnchor="middle" dominantBaseline="central"
                fontSize="15" fill={member.avatarColor} fontWeight="800">{member.avatar}</text>
              <text x={pos.x} y={pos.y + 11} textAnchor="middle" fontSize="8" fill="rgba(255,255,255,0.5)">{member.relation}</text>
              <text x={pos.x} y={pos.y + 21} textAnchor="middle" fontSize="9" fill={scoreColor} fontWeight="700">{member.score}</text>
              {statusDot && (
                <circle cx={pos.x + 22} cy={pos.y - 22} r="5"
                  fill="#FFB300"
                  style={{ animation: 'pulse-glow 1.5s ease-in-out infinite' }}
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function FamilyVault() {
  const [selected, setSelected] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div style={{ padding: '16px 16px calc(var(--nav-height) + 24px)' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 900, marginBottom: 3 }}>Family Protection Vault</h1>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              {MEMBERS.length} members · {TOTAL_COVER} combined cover · {FAMILY_PREMIUM}
            </p>
          </div>
          <button
            className="btn-primary"
            onClick={() => setShowAddModal(true)}
            style={{ fontSize: 12, padding: '10px 18px', minHeight: 40 }}
          >
            + Add Member
          </button>
        </div>

        <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
          {[
            { icon: '👨‍👩‍👧‍👦', label: 'Members', value: MEMBERS.length, color: 'var(--primary)' },
            { icon: '🛡️', label: 'Total Cover', value: TOTAL_COVER, color: 'var(--green)' },
            { icon: '💰', label: 'Family Premium', value: FAMILY_PREMIUM, color: 'var(--amber)' },
            { icon: '⭐', label: 'Avg Score', value: `${Math.round(MEMBERS.reduce((a, m) => a + m.score, 0) / MEMBERS.length)} / 100`, color: 'var(--green)' },
          ].map(s => (
            <div key={s.label} style={{
              flex: '1 1 160px',
              background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
              borderRadius: 16, padding: '14px 16px',
              display: 'flex', gap: 10, alignItems: 'center',
            }}>
              <span style={{ fontSize: 22, flexShrink: 0 }}>{s.icon}</span>
              <div>
                <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>{s.label}</p>
                <p style={{ fontSize: 15, fontWeight: 800, color: s.color }}>{s.value}</p>
              </div>
            </div>
          ))}
        </div>

        <FamilyHealthTree members={MEMBERS} selected={selected} onSelect={setSelected} />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: 12, marginBottom: 20,
        }}>
          {MEMBERS.map(m => (
            <MemberCard
              key={m.id}
              member={m}
              selected={selected?.id === m.id}
              onClick={setSelected}
            />
          ))}
        </div>

        <MemberDetail member={selected} />

        {showAddModal && (
          <div style={{
            position: 'fixed', inset: 0, zIndex: 300,
            background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 20,
          }} onClick={() => setShowAddModal(false)}>
            <div style={{
              background: 'var(--bg-surface)', border: '1px solid var(--border)',
              borderRadius: 22, padding: 28, maxWidth: 400, width: '100%',
              animation: 'slide-up 0.3s ease',
            }} onClick={e => e.stopPropagation()}>
              <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 6 }}>Add Family Member</h3>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 20 }}>
                Extend your protection to loved ones
              </p>

              {['Spouse', 'Child', 'Parent', 'Sibling'].map(r => (
                <button key={r} className="btn-ghost"
                  style={{ width: '100%', marginBottom: 10, justifyContent: 'flex-start', gap: 12 }}
                  onClick={() => setShowAddModal(false)}
                >
                  <span>{r === 'Spouse' ? '💑' : r === 'Child' ? '👶' : r === 'Parent' ? '👴' : '👫'}</span>
                  Add {r}
                </button>
              ))}

              <button className="btn-ghost" style={{ width: '100%', marginTop: 4, fontSize: 12 }}
                onClick={() => setShowAddModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
