import { useState } from 'react';

export default function LoginPage({ onSuccess, onBack, theme, toggleTheme }) {
  const [mode, setMode] = useState('otp');
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['','','','','','']);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const sendOtp = () => {
    if (phone.length < 10) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setOtpSent(true); setStep(2); }, 1200);
  };

  const verifyOtp = () => {
    const code = otp.join('');
    if (code.length < 6) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); onSuccess(); }, 1400);
  };

  const loginEmail = () => {
    if (!email || !password) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); onSuccess(); }, 1400);
  };

  const handleOtpChange = (val, idx) => {
    const next = [...otp];
    next[idx] = val.slice(-1);
    setOtp(next);
    if (val && idx < 5) {
      document.getElementById(`otp-${idx+1}`)?.focus();
    }
  };

  const handleOtpKey = (e, idx) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      document.getElementById(`otp-${idx-1}`)?.focus();
    }
  };

  const inputStyle = {
    width:'100%', padding:'14px 16px', borderRadius:14, fontSize:15,
    background:'var(--bg-card)', border:'1px solid var(--border)',
    color:'var(--text-primary)', outline:'none', transition:'border-color 0.2s ease',
    fontFamily:"'Inter',-apple-system,sans-serif",
  };

  const btnPrimary = {
    width:'100%', padding:'15px', borderRadius:999, fontSize:15, fontWeight:800,
    background: loading ? 'rgba(225,6,0,0.5)' : 'linear-gradient(135deg,#E10600,#FF4D6D)',
    border:'none', color:'white', cursor: loading ? 'not-allowed' : 'pointer',
    boxShadow: loading ? 'none' : '0 6px 24px rgba(225,6,0,0.4)',
    transition:'all 0.25s ease',
  };

  return (
    <div style={{
      minHeight:'100dvh', background:'var(--bg-main)', color:'var(--text-primary)',
      fontFamily:"'Inter',-apple-system,sans-serif",
      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
      padding:'24px 16px',
      position:'relative', overflow:'hidden',
      transition:'background 0.35s ease, color 0.35s ease',
    }}>
      <div style={{
        position:'absolute', top:'30%', left:'50%', transform:'translate(-50%,-50%)',
        width:600, height:600, borderRadius:'50%',
        background:'radial-gradient(ellipse,rgba(225,6,0,0.06) 0%,transparent 65%)',
        pointerEvents:'none',
      }}/>

      <button onClick={onBack} style={{
        position:'absolute', top:24, left:24,
        background:'var(--bg-card)', border:'1px solid var(--border)',
        borderRadius:12, padding:'8px 16px', color:'var(--text-secondary)',
        fontSize:13, fontWeight:600, cursor:'pointer', display:'flex', alignItems:'center', gap:6,
        transition:'all 0.2s',
      }}
        onMouseEnter={e => e.currentTarget.style.color='var(--text-primary)'}
        onMouseLeave={e => e.currentTarget.style.color='var(--text-secondary)'}
      >
        ← Back
      </button>

      {toggleTheme && (
        <button onClick={toggleTheme} style={{
          position:'absolute', top:24, right:24,
          background:'var(--bg-card)', border:'1px solid var(--border)',
          borderRadius:'50%', width:38, height:38,
          display:'flex', alignItems:'center', justifyContent:'center',
          cursor:'pointer', fontSize:17, transition:'all 0.3s ease',
        }}>
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      )}

      <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:36 }}>
        <div style={{
          width:38, height:38, borderRadius:10,
          background:'linear-gradient(135deg,#E10600,#FF4D6D)',
          display:'flex', alignItems:'center', justifyContent:'center', fontSize:19, fontWeight:900, color:'white',
        }}>S</div>
        <span style={{ fontSize:22, fontWeight:900, letterSpacing:'-0.5px' }}>SwasthPe</span>
      </div>

      <div style={{
        width:'100%', maxWidth:420,
        background:'var(--bg-card)', border:'1px solid var(--border)',
        borderRadius:28, padding:'36px 32px',
        boxShadow:'var(--shadow-card)',
        animation:'slide-up 0.4s ease',
      }}>
        <div style={{ textAlign:'center', marginBottom:28 }}>
          <h1 style={{ fontSize:28, fontWeight:900, letterSpacing:'-1px', marginBottom:6 }}>Welcome Back</h1>
          <p style={{ fontSize:14, color:'var(--text-secondary)' }}>Login to your secure SwasthPe portal</p>
        </div>

        <div style={{
          display:'flex', background:'var(--bg-card)', borderRadius:12,
          padding:4, marginBottom:26, gap:0,
        }}>
          {[{ id:'otp', label:'Mobile OTP' }, { id:'email', label:'Email' }].map(t => (
            <button key={t.id} onClick={() => { setMode(t.id); setStep(1); }} style={{
              flex:1, padding:'9px 0', borderRadius:10, fontSize:13, fontWeight:600,
              background: mode===t.id ? 'rgba(225,6,0,0.85)' : 'transparent',
              border:'none', color: mode===t.id ? 'white' : 'rgba(255,255,255,0.5)',
              cursor:'pointer', transition:'all 0.2s ease',
            }}>{t.label}</button>
          ))}
        </div>

        {mode === 'otp' && (
          <>
            {step === 1 && (
              <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
                <div>
                  <label style={{ fontSize:12, fontWeight:600, color:'rgba(255,255,255,0.5)', marginBottom:8, display:'block', letterSpacing:'0.5px' }}>MOBILE NUMBER</label>
                  <div style={{ display:'flex', gap:10 }}>
                    <div style={{
                      padding:'14px 12px', borderRadius:14, fontSize:14, fontWeight:600,
                      background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.12)',
                      color:'rgba(255,255,255,0.6)', whiteSpace:'nowrap', flexShrink:0,
                    }}>🇮🇳 +91</div>
                    <input
                      type="tel" maxLength={10} value={phone}
                      onChange={e => setPhone(e.target.value.replace(/\D/g,''))}
                      placeholder="Enter 10-digit number"
                      style={{ ...inputStyle, flex:1 }}
                      onFocus={e => e.target.style.borderColor='rgba(225,6,0,0.5)'}
                      onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.12)'}
                    />
                  </div>
                </div>
                <button onClick={sendOtp} disabled={phone.length < 10 || loading} style={{
                  ...btnPrimary,
                  opacity: phone.length < 10 ? 0.5 : 1,
                }}>
                  {loading ? 'Sending OTP...' : 'Send OTP'}
                </button>
              </div>
            )}

            {step === 2 && (
              <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
                <div>
                  <label style={{ fontSize:12, fontWeight:600, color:'rgba(255,255,255,0.5)', marginBottom:8, display:'block', letterSpacing:'0.5px' }}>ENTER OTP</label>
                  <p style={{ fontSize:12, color:'rgba(255,255,255,0.4)', marginBottom:14 }}>Sent to +91 {phone}</p>
                  <div style={{ display:'flex', gap:8, justifyContent:'center' }}>
                    {otp.map((v, i) => (
                      <input
                        key={i} id={`otp-${i}`} type="text" inputMode="numeric"
                        maxLength={1} value={v}
                        onChange={e => handleOtpChange(e.target.value, i)}
                        onKeyDown={e => handleOtpKey(e, i)}
                        style={{
                          width:44, height:52, borderRadius:12, textAlign:'center',
                          fontSize:20, fontWeight:800,
                          background: v ? 'rgba(225,6,0,0.12)' : 'rgba(255,255,255,0.05)',
                          border: `1px solid ${v ? 'rgba(225,6,0,0.45)' : 'rgba(255,255,255,0.12)'}`,
                          color:'white', outline:'none', transition:'all 0.2s ease',
                        }}
                      />
                    ))}
                  </div>
                </div>
                <button onClick={verifyOtp} disabled={otp.join('').length < 6 || loading} style={{
                  ...btnPrimary,
                  opacity: otp.join('').length < 6 ? 0.5 : 1,
                }}>
                  {loading ? 'Verifying...' : 'Verify & Login'}
                </button>
                <button onClick={() => { setStep(1); setOtp(['','','','','','']); }} style={{
                  background:'none', border:'none', color:'rgba(255,255,255,0.45)',
                  fontSize:13, cursor:'pointer', textAlign:'center',
                }}>
                  Change number
                </button>
              </div>
            )}
          </>
        )}

        {mode === 'email' && (
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <div>
              <label style={{ fontSize:12, fontWeight:600, color:'rgba(255,255,255,0.5)', marginBottom:8, display:'block', letterSpacing:'0.5px' }}>EMAIL ADDRESS</label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com" style={inputStyle}
                onFocus={e => e.target.style.borderColor='rgba(225,6,0,0.5)'}
                onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.12)'}
              />
            </div>
            <div>
              <label style={{ fontSize:12, fontWeight:600, color:'rgba(255,255,255,0.5)', marginBottom:8, display:'block', letterSpacing:'0.5px' }}>PASSWORD</label>
              <div style={{ position:'relative' }}>
                <input
                  type={showPass ? 'text' : 'password'} value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password" style={{ ...inputStyle, paddingRight:46 }}
                  onFocus={e => e.target.style.borderColor='rgba(225,6,0,0.5)'}
                  onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.12)'}
                />
                <button onClick={() => setShowPass(s => !s)} style={{
                  position:'absolute', right:14, top:'50%', transform:'translateY(-50%)',
                  background:'none', border:'none', color:'rgba(255,255,255,0.45)',
                  cursor:'pointer', fontSize:16, padding:0,
                }}>{showPass ? '🙈' : '👁️'}</button>
              </div>
              <div style={{ textAlign:'right', marginTop:6 }}>
                <span style={{ fontSize:12, color:'#E10600', cursor:'pointer', fontWeight:600 }}>Forgot password?</span>
              </div>
            </div>
            <button onClick={loginEmail} disabled={!email || !password || loading} style={{
              ...btnPrimary,
              opacity: (!email || !password) ? 0.5 : 1,
            }}>
              {loading ? 'Logging in...' : 'Login Securely'}
            </button>
          </div>
        )}

        <div style={{ display:'flex', alignItems:'center', gap:12, margin:'20px 0' }}>
          <div style={{ flex:1, height:1, background:'rgba(255,255,255,0.08)' }}/>
          <span style={{ fontSize:12, color:'rgba(255,255,255,0.3)', fontWeight:500 }}>or continue with</span>
          <div style={{ flex:1, height:1, background:'rgba(255,255,255,0.08)' }}/>
        </div>

        <button onClick={onSuccess} style={{
          width:'100%', padding:'13px 0', borderRadius:14, fontSize:14, fontWeight:600,
          background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.12)',
          color:'white', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:10,
          transition:'all 0.2s ease',
        }}
          onMouseEnter={e => { e.currentTarget.style.background='rgba(255,255,255,0.1)'; e.currentTarget.style.borderColor='rgba(255,255,255,0.22)'; }}
          onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor='rgba(255,255,255,0.12)'; }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#EA4335" d="M5.27 9.77A7.08 7.08 0 0 1 12 4.93c1.84 0 3.49.67 4.77 1.76l3.55-3.55A11.95 11.95 0 0 0 12 1C7.39 1 3.4 3.61 1.27 7.46l4 3.31Z"/>
            <path fill="#34A853" d="M16.04 18.01A7.03 7.03 0 0 1 12 19.07a7.08 7.08 0 0 1-6.73-4.93l-4 3.08A11.95 11.95 0 0 0 12 23c3.18 0 5.9-1.18 8.01-3.1l-3.97-1.89Z"/>
            <path fill="#4A90D9" d="M20.01 19.9A11.91 11.91 0 0 0 23 12c0-.74-.07-1.46-.19-2.15H12v4.56h6.19a5.27 5.27 0 0 1-2.14 3.45l3.96 1.89.-.0Z"/>
            <path fill="#FBBC05" d="M5.27 14.14A7.08 7.08 0 0 1 4.93 12c0-.74.13-1.46.34-2.13l-4-3.31A11.95 11.95 0 0 0 0 12c0 1.92.46 3.73 1.27 5.34l4-3.2Z"/>
          </svg>
          Continue with Google
        </button>

        <p style={{ textAlign:'center', fontSize:13, color:'rgba(255,255,255,0.4)', marginTop:22 }}>
          New user?{' '}
          <span onClick={onSuccess} style={{ color:'#E10600', cursor:'pointer', fontWeight:700, textDecoration:'underline' }}>Register here</span>
        </p>
      </div>

      <div style={{
        marginTop:24, display:'flex', alignItems:'center', gap:7,
        background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)',
        borderRadius:10, padding:'8px 14px',
      }}>
        <span style={{ fontSize:14 }}>🔐</span>
        <p style={{ fontSize:11, color:'rgba(255,255,255,0.35)' }}>256-bit encrypted · Secure login · Your data is protected</p>
      </div>
    </div>
  );
}
