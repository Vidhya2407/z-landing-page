import { useState } from 'react';

const STEPS = [
  { id: 'type',      label: 'Claim Type',     icon: '📋' },
  { id: 'details',   label: 'Details',         icon: '📝' },
  { id: 'documents', label: 'Documents',       icon: '📎' },
  { id: 'review',    label: 'Review & Submit', icon: '✅' },
];

const CLAIM_TYPES = [
  { id: 'cashless',    label: 'Cashless Hospitalisation', icon: '🏥', desc: 'Pre-authorise treatment at network hospital', time: '2-4 hrs' },
  { id: 'reimbursement', label: 'Reimbursement Claim', icon: '💰', desc: 'Get reimbursed for out-of-pocket expenses', time: '5-7 days' },
  { id: 'critical',   label: 'Critical Illness',  icon: '🚨', desc: 'Lump-sum claim for listed critical conditions', time: '3-5 days' },
  { id: 'accident',   label: 'Accident Benefit',  icon: '⚡', desc: 'Cover for accidental injuries or disability', time: '4-6 days' },
  { id: 'opd',        label: 'OPD / Outpatient',  icon: '🩺', desc: 'Doctor visits, tests, and medications', time: '24-48 hrs' },
];

const ACTIVE_CLAIMS = [
  {
    id: 'CLM-2024-0892',
    type: 'Reimbursement Claim',
    amount: '₹18,500',
    hospital: 'Apollo Hospital, Delhi',
    date: 'Feb 18, 2026',
    status: 'under-review',
    progress: 60,
    steps: ['Submitted', 'Received', 'Under Review', 'Approved', 'Disbursed'],
    currentStep: 2,
  },
  {
    id: 'CLM-2024-0744',
    type: 'OPD Claim',
    amount: '₹3,200',
    hospital: 'Max Diagnostics',
    date: 'Jan 30, 2026',
    status: 'approved',
    progress: 100,
    steps: ['Submitted', 'Received', 'Under Review', 'Approved', 'Disbursed'],
    currentStep: 4,
  },
];

const DOC_LIST = [
  { id: 'discharge', label: 'Discharge Summary', required: true, uploaded: false },
  { id: 'bills',     label: 'Hospital Bills / Invoices', required: true, uploaded: false },
  { id: 'prescription', label: 'Doctor\'s Prescription', required: true, uploaded: false },
  { id: 'reports',   label: 'Diagnostic Reports', required: false, uploaded: false },
  { id: 'id',        label: 'Policy ID / Health Card', required: true, uploaded: true },
];

function StepBar({ currentStep }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24 }}>
      {STEPS.map((s, i) => {
        const done = i < currentStep;
        const active = i === currentStep;
        return (
          <div key={s.id} style={{ display: 'flex', alignItems: 'center', flex: i < STEPS.length - 1 ? 1 : 0 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <div style={{
                width: 34, height: 34, borderRadius: '50%',
                background: done ? 'var(--green)' : active ? 'var(--primary-gradient)' : 'var(--bg-card)',
                border: `2px solid ${done ? 'var(--green)' : active ? 'var(--primary)' : 'var(--border)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: done ? 14 : 16,
                transition: 'all 0.3s ease',
                boxShadow: active ? '0 0 12px rgba(225,6,0,0.4)' : 'none',
              }}>
                {done ? '✓' : s.icon}
              </div>
              <span style={{ fontSize: 9, fontWeight: 600, color: active ? 'white' : 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div style={{
                flex: 1, height: 2, margin: '0 6px', marginBottom: 16,
                background: done ? 'var(--green)' : 'var(--border)',
                transition: 'background 0.3s ease',
              }}/>
            )}
          </div>
        );
      })}
    </div>
  );
}

const STEP_DETAILS = {
  'Submitted':    { icon: '📤', time: '-',        desc: 'Claim received in system' },
  'Received':     { icon: '📥', time: '< 1 hr',   desc: 'Documents received & logged' },
  'Under Review': { icon: '🔍', time: '1-2 days',  desc: 'AI verification in progress' },
  'Approved':     { icon: '✅', time: '3-5 days',  desc: 'Claim approved for disbursement' },
  'Disbursed':    { icon: '💰', time: '1-2 days',  desc: 'Amount transferred to account' },
};

function ClaimProgressBar({ claim }) {
  const [expanded, setExpanded] = useState(false);
  const statusColor = claim.status === 'approved' ? 'var(--green)' : claim.status === 'rejected' ? 'var(--critical)' : 'var(--amber)';

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
      borderRadius: 18, padding: 16,
      transition: 'border-color 0.2s ease',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div>
          <p style={{ fontSize: 13, fontWeight: 700 }}>{claim.type}</p>
          <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>
            {claim.id} · {claim.hospital}
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontSize: 16, fontWeight: 800, color: 'var(--green)' }}>{claim.amount}</p>
          <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>{claim.date}</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
        {claim.steps.map((s, i) => {
          const done = i <= claim.currentStep;
          const active = i === claim.currentStep;
          return (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <div style={{
                width: '100%', height: 4, borderRadius: 2,
                background: done ? (active && claim.status !== 'approved' ? 'var(--amber)' : 'var(--green)') : 'var(--border)',
                transition: 'background 0.3s ease',
              }}/>
              <span style={{
                fontSize: 8, fontWeight: done ? 600 : 400,
                color: done ? (active && claim.status !== 'approved' ? 'var(--amber)' : 'var(--green)') : 'var(--text-muted)',
                textAlign: 'center',
              }}>{s}</span>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: expanded ? 12 : 0 }}>
        <span style={{
          fontSize: 11, fontWeight: 700, color: statusColor,
          background: `${statusColor}15`, border: `1px solid ${statusColor}30`,
          borderRadius: 6, padding: '3px 9px',
        }}>
          {claim.status === 'approved' ? '✅ Approved' : claim.status === 'rejected' ? '❌ Rejected' : '⏳ Under Review'}
        </span>
        <button onClick={() => setExpanded(e => !e)} style={{
          background: 'none', border: 'none', color: 'var(--text-muted)',
          fontSize: 11, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4,
        }}>
          {expanded ? 'Hide Timeline ▴' : 'Timeline ▾'}
        </button>
      </div>

      {expanded && (
        <div style={{ animation: 'slide-up 0.25s ease', paddingTop: 6 }}>
          <div style={{ height: 1, background: 'var(--border)', marginBottom: 12 }}/>
          <p style={{ fontSize: 11, fontWeight: 700, marginBottom: 10, color: 'var(--text-secondary)' }}>🔐 Claim Transparency Timeline</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {claim.steps.map((s, i) => {
              const done = i <= claim.currentStep;
              const active = i === claim.currentStep;
              const detail = STEP_DETAILS[s] || { icon: '●', time: '-', desc: '' };
              const dotColor = done ? (active && claim.status !== 'approved' ? 'var(--amber)' : 'var(--green)') : 'var(--border)';
              return (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0, width: 24 }}>
                    <div style={{
                      width: 24, height: 24, borderRadius: '50%',
                      background: done ? `${dotColor}20` : 'transparent',
                      border: `2px solid ${dotColor}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 11,
                      boxShadow: active ? `0 0 8px ${dotColor}66` : 'none',
                      animation: active ? 'pulse-glow 1.5s infinite' : 'none',
                    }}>
                      {done ? (active && claim.status !== 'approved' ? '⏳' : '✓') : '○'}
                    </div>
                    {i < claim.steps.length - 1 && (
                      <div style={{
                        width: 2, height: 28, borderRadius: 1,
                        background: i < claim.currentStep ? 'var(--green)' : 'var(--border)',
                        margin: '2px 0',
                      }}/>
                    )}
                  </div>
                  <div style={{ flex: 1, paddingBottom: i < claim.steps.length - 1 ? 0 : 0, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <p style={{ fontSize: 12, fontWeight: done ? 700 : 500, color: done ? 'white' : 'var(--text-muted)', lineHeight: 1.3 }}>
                          {detail.icon} {s}
                        </p>
                        <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 8 }}>{detail.desc}</p>
                      </div>
                      <span style={{ fontSize: 9, color: 'var(--text-muted)', flexShrink: 0, marginLeft: 8 }}>{detail.time}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ClaimAssistant() {
  const [activeTab, setActiveTab] = useState('track');
  const [claimStep, setClaimStep] = useState(0);
  const [selectedType, setSelectedType] = useState(null);
  const [docs, setDocs] = useState(DOC_LIST);

  const toggleDoc = (id) => {
    setDocs(prev => prev.map(d => d.id === id ? { ...d, uploaded: !d.uploaded } : d));
  };

  const allRequiredUploaded = docs.filter(d => d.required).every(d => d.uploaded);

  return (
    <div style={{ padding: '16px 16px calc(var(--nav-height) + 24px)' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>

        <div style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 3 }}>
            <h1 style={{ fontSize: 20, fontWeight: 900 }}>AI Claim Assistant</h1>
            <span style={{
              fontSize: 9, background: 'rgba(0,200,83,0.15)', color: 'var(--green)',
              border: '1px solid rgba(0,200,83,0.3)', borderRadius: 6, padding: '3px 7px',
              fontWeight: 700, letterSpacing: '0.5px',
            }}>ZERO PAPERWORK</span>
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
            AI-powered claim processing · Auto OCR verification · Live tracking
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          {[
            { id: 'track', label: '📡 Track Claims' },
            { id: 'new',   label: '➕ New Claim' },
          ].map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
              flex: 1, padding: '10px 16px', borderRadius: 'var(--radius-md)',
              background: activeTab === t.id ? 'var(--primary-gradient)' : 'var(--bg-card)',
              border: `1px solid ${activeTab === t.id ? 'transparent' : 'var(--border)'}`,
              color: activeTab === t.id ? 'white' : 'var(--text-secondary)',
              fontSize: 13, fontWeight: 600, cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}>{t.label}</button>
          ))}
        </div>

        {activeTab === 'track' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{
              background: 'linear-gradient(135deg, rgba(0,200,83,0.1) 0%, rgba(21,21,21,0.97) 100%)',
              border: '1px solid rgba(0,200,83,0.2)', borderRadius: 18, padding: '14px 18px',
              display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap',
            }}>
              {[
                { label: 'Active Claims', value: '1', color: 'var(--amber)' },
                { label: 'Approved (2026)', value: '4', color: 'var(--green)' },
                { label: 'Total Claimed', value: '₹1.12L', color: 'white' },
                { label: 'Avg Settlement', value: '3.2 days', color: '#38BDF8' },
              ].map(s => (
                <div key={s.label} style={{ flex: '1 1 100px', textAlign: 'center' }}>
                  <p style={{ fontSize: 18, fontWeight: 800, color: s.color }}>{s.value}</p>
                  <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>{s.label}</p>
                </div>
              ))}
            </div>
            {ACTIVE_CLAIMS.map(c => <ClaimProgressBar key={c.id} claim={c} />)}
          </div>
        )}

        {activeTab === 'new' && (
          <div>
            <StepBar currentStep={claimStep} />

            {claimStep === 0 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
                {CLAIM_TYPES.map(t => (
                  <div
                    key={t.id}
                    onClick={() => setSelectedType(t.id)}
                    style={{
                      background: selectedType === t.id ? 'linear-gradient(135deg, rgba(225,6,0,0.12) 0%, rgba(21,21,21,0.97) 100%)' : 'rgba(255,255,255,0.03)',
                      border: `1.5px solid ${selectedType === t.id ? 'rgba(225,6,0,0.5)' : 'var(--border)'}`,
                      borderRadius: 16, padding: 16, cursor: 'pointer',
                      transition: 'all 0.25s ease',
                    }}
                  >
                    <div style={{ fontSize: 28, marginBottom: 10 }}>{t.icon}</div>
                    <p style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{t.label}</p>
                    <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8 }}>{t.desc}</p>
                    <span style={{ fontSize: 10, color: 'var(--green)', fontWeight: 600 }}>⏱ {t.time}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'flex-end', gridColumn: '1 / -1', marginTop: 4 }}>
                  <button className="btn-primary" style={{ fontSize: 13 }}
                    onClick={() => selectedType && setClaimStep(1)}
                    disabled={!selectedType}
                  >Continue →</button>
                </div>
              </div>
            )}

            {claimStep === 1 && (
              <div style={{ maxWidth: 520 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {[
                    { label: 'Hospital Name', placeholder: 'e.g. Apollo Hospital, Delhi' },
                    { label: 'Date of Admission', placeholder: 'DD / MM / YYYY', type: 'date' },
                    { label: 'Date of Discharge', placeholder: 'DD / MM / YYYY', type: 'date' },
                    { label: 'Diagnosis / Condition', placeholder: 'e.g. Appendicitis' },
                    { label: 'Total Bill Amount (₹)', placeholder: 'e.g. 45000' },
                    { label: 'Treating Doctor', placeholder: 'Dr. Full Name' },
                  ].map(f => (
                    <div key={f.label}>
                      <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>
                        {f.label}
                      </label>
                      <input type={f.type || 'text'} placeholder={f.placeholder} style={{
                        width: '100%', padding: '11px 14px', borderRadius: 10,
                        background: 'var(--bg-card)', border: '1px solid var(--border)',
                        color: 'white', fontSize: 13,
                        transition: 'border-color 0.2s ease',
                      }}
                      onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                      />
                    </div>
                  ))}
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button className="btn-ghost" onClick={() => setClaimStep(0)} style={{ flex: 1 }}>← Back</button>
                    <button className="btn-primary" onClick={() => setClaimStep(2)} style={{ flex: 2 }}>Next →</button>
                  </div>
                </div>
              </div>
            )}

            {claimStep === 2 && (
              <div style={{ maxWidth: 540 }}>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16 }}>
                  Upload required documents. AI will auto-verify content using OCR.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                  {docs.map(d => (
                    <div key={d.id} style={{
                      background: 'rgba(255,255,255,0.03)', border: `1px solid ${d.uploaded ? 'rgba(0,200,83,0.3)' : 'var(--border)'}`,
                      borderRadius: 12, padding: '12px 14px',
                      display: 'flex', gap: 12, alignItems: 'center',
                      cursor: 'pointer', transition: 'all 0.2s ease',
                    }} onClick={() => toggleDoc(d.id)}>
                      <div style={{
                        width: 36, height: 36, borderRadius: 8,
                        background: d.uploaded ? 'rgba(0,200,83,0.12)' : 'var(--bg-card)',
                        border: `1px solid ${d.uploaded ? 'rgba(0,200,83,0.3)' : 'var(--border)'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 18, flexShrink: 0,
                      }}>
                        {d.uploaded ? '✅' : '📎'}
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: 13, fontWeight: 600 }}>{d.label}</p>
                        <p style={{ fontSize: 10, color: d.required ? 'var(--amber)' : 'var(--text-muted)' }}>
                          {d.required ? '* Required' : 'Optional'}
                          {d.uploaded && ' · ✓ OCR Verified'}
                        </p>
                      </div>
                      <button style={{
                        background: d.uploaded ? 'rgba(0,200,83,0.1)' : 'var(--primary-gradient)',
                        border: 'none', borderRadius: 8,
                        color: d.uploaded ? 'var(--green)' : 'white',
                        fontSize: 11, fontWeight: 600, padding: '6px 12px', cursor: 'pointer',
                      }}>
                        {d.uploaded ? 'Uploaded' : '+ Upload'}
                      </button>
                    </div>
                  ))}
                </div>
                {!allRequiredUploaded && (
                  <p style={{ fontSize: 11, color: 'var(--amber)', marginBottom: 14 }}>
                    ⚠️ Upload all required documents to continue
                  </p>
                )}
                <div style={{ display: 'flex', gap: 10 }}>
                  <button className="btn-ghost" onClick={() => setClaimStep(1)} style={{ flex: 1 }}>← Back</button>
                  <button className="btn-primary" onClick={() => setClaimStep(3)} style={{ flex: 2 }}>
                    Review Claim →
                  </button>
                </div>
              </div>
            )}

            {claimStep === 3 && (
              <div style={{ maxWidth: 520 }}>
                <div style={{
                  background: 'linear-gradient(145deg, rgba(0,200,83,0.08) 0%, rgba(21,21,21,0.97) 100%)',
                  border: '1px solid rgba(0,200,83,0.2)', borderRadius: 18, padding: 20, marginBottom: 16,
                }}>
                  <p style={{ fontSize: 14, fontWeight: 800, marginBottom: 14 }}>🔍 AI Verification Summary</p>
                  {[
                    { label: 'Claim Type', value: CLAIM_TYPES.find(t => t.id === selectedType)?.label || 'Reimbursement', ok: true },
                    { label: 'Policy Coverage', value: 'Swasth Gold — Valid', ok: true },
                    { label: 'Pre-authorisation', value: 'Not Required', ok: true },
                    { label: 'Documents', value: `${docs.filter(d => d.uploaded).length} / ${docs.length} uploaded`, ok: docs.filter(d => d.required).every(d => d.uploaded) },
                    { label: 'Estimated Settlement', value: '3-5 business days', ok: true },
                  ].map(r => (
                    <div key={r.label} style={{
                      display: 'flex', justifyContent: 'space-between',
                      padding: '10px 0', borderBottom: '1px solid var(--border)',
                    }}>
                      <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{r.label}</span>
                      <span style={{ fontSize: 13, fontWeight: 600, color: r.ok ? 'var(--green)' : 'var(--amber)' }}>
                        {r.ok ? '✓ ' : '⚠ '}{r.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: 10 }}>
                  <button className="btn-ghost" onClick={() => setClaimStep(2)} style={{ flex: 1 }}>← Back</button>
                  <button className="btn-primary" style={{ flex: 2 }}
                    onClick={() => { setClaimStep(0); setSelectedType(null); setActiveTab('track'); }}
                  >
                    🚀 Submit Claim
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
