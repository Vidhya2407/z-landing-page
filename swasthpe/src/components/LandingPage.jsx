import { useState, useEffect, useRef } from 'react';

function RevealSection({ children, delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'none' : 'translateY(30px)',
      transition: `opacity 0.7s ${delay}s ease, transform 0.7s ${delay}s cubic-bezier(0.4,0,0.2,1)`,
    }}>{children}</div>
  );
}

function AnimatedGrowthChart() {
  const [drawn, setDrawn] = useState(false);
  useEffect(() => { const t = setTimeout(() => setDrawn(true), 500); return () => clearTimeout(t); }, []);
  const W = 560, H = 160;
  const pts = [[0,148],[56,136],[112,122],[168,108],[224,90],[280,72],[336,52],[392,34],[448,18],[504,8],[560,2]];
  const d = pts.map(([x,y],i) => `${i===0?'M':'L'}${x},${y}`).join(' ');
  const area = d + ` L560,160 L0,160 Z`;
  return (
    <div style={{ width:'100%', maxWidth:560, margin:'0 auto' }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width:'100%', height:'auto', display:'block' }}>
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E10600" stopOpacity="0.28"/>
            <stop offset="100%" stopColor="#E10600" stopOpacity="0"/>
          </linearGradient>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E10600"/>
            <stop offset="100%" stopColor="#FF4D6D"/>
          </linearGradient>
        </defs>
        {[0.25,0.5,0.75].map((r,i) => (
          <line key={i} x1="0" y1={H*r} x2={W} y2={H*r} stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="5 5"/>
        ))}
        <path d={area} fill="url(#areaGrad)" style={{ opacity: drawn?1:0, transition:'opacity 1.2s 0.5s ease' }}/>
        <path d={d} fill="none" stroke="url(#lineGrad)" strokeWidth="2.5" strokeLinecap="round"
          style={{
            strokeDasharray: '1200',
            strokeDashoffset: drawn ? '0' : '1200',
            transition: drawn ? 'stroke-dashoffset 2s 0.2s cubic-bezier(0.4,0,0.2,1)' : 'none',
          }}
        />
        {drawn && pts.filter((_,i) => i%2===0 && i>0).map(([x,y],i) => (
          <circle key={i} cx={x} cy={y} r="3.5" fill="#FF4D6D" stroke="#0E0E0E" strokeWidth="2"/>
        ))}
        <text x="8" y="155" fontSize="9" fill="rgba(255,255,255,0.25)">Year 0</text>
        <text x="540" y="14" fontSize="9" fill="#00C853" textAnchor="end">+47% Growth</text>
      </svg>
    </div>
  );
}

function CoverageCalculator() {
  const [daily, setDaily] = useState(50);
  const [dur, setDur] = useState('1Y');
  const yrs = { '6M': 0.5, '1Y': 1, '2Y': 2, '3Y': 3 };
  const y = yrs[dur] || 1;
  const coverage = Math.round(daily * 365 * y * 34 * (1 + 0.015 * y));
  const monthly = daily * 30;
  const total = Math.round(daily * 365 * y);
  const ratio = Math.min(coverage / 2000000, 1);
  const covL = (coverage / 100000).toFixed(1);

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(225,6,0,0.2)',
      borderRadius: 24, padding: 'clamp(24px,4vw,36px) clamp(20px,4vw,32px)',
      maxWidth: 540, margin: '0 auto',
    }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ display:'flex', justifyContent:'space-between', marginBottom:10 }}>
          <label style={{ fontSize:13, color:'rgba(255,255,255,0.55)' }}>Daily Premium</label>
          <span style={{ fontSize:20, fontWeight:900, color:'#E10600' }}>&#8377;{daily}/day</span>
        </div>
        <input type="range" min="40" max="500" step="10" value={daily}
          onChange={e => setDaily(Number(e.target.value))}
          style={{
            width:'100%', height:6, borderRadius:3, outline:'none', border:'none', cursor:'pointer',
            WebkitAppearance:'none', appearance:'none',
            background: `linear-gradient(90deg,#E10600 ${((daily-40)/460)*100}%,rgba(255,255,255,0.1) ${((daily-40)/460)*100}%)`,
          }}
        />
        <div style={{ display:'flex', justifyContent:'space-between', marginTop:5 }}>
          <span style={{ fontSize:10, color:'var(--text-muted)' }}>&#8377;40</span>
          <span style={{ fontSize:10, color:'var(--text-muted)' }}>&#8377;500</span>
        </div>
      </div>

      <div style={{ marginBottom:24 }}>
        <p style={{ fontSize:13, color:'rgba(255,255,255,0.55)', marginBottom:10 }}>Duration</p>
        <div style={{ display:'flex', gap:8 }}>
          {['6M','1Y','2Y','3Y'].map(d => (
            <button key={d} onClick={() => setDur(d)} style={{
              flex:1, padding:'10px 0', borderRadius:12, fontWeight:700, fontSize:13,
              background: dur===d ? 'linear-gradient(135deg,#E10600,#FF4D6D)' : 'rgba(255,255,255,0.05)',
              border: `1px solid ${dur===d ? 'transparent' : 'rgba(255,255,255,0.1)'}`,
              color: dur===d ? 'white' : 'rgba(255,255,255,0.45)',
              cursor:'pointer', transition:'all 0.2s ease',
            }}>{d}</button>
          ))}
        </div>
      </div>

      <div style={{
        background:'linear-gradient(135deg,rgba(225,6,0,0.12) 0%,rgba(21,21,21,0.97) 100%)',
        border:'1px solid rgba(225,6,0,0.25)', borderRadius:18, padding:'22px 20px',
      }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:14 }}>
          <div>
            <p style={{ fontSize:10, color:'var(--text-secondary)', letterSpacing:'1px', textTransform:'uppercase', marginBottom:4 }}>Projected Coverage</p>
            <p style={{ fontSize:38, fontWeight:900, letterSpacing:'-2px', lineHeight:1 }}>&#8377;{covL}L</p>
            <p style={{ fontSize:11, color:'#00C853', marginTop:5, fontWeight:600 }}>&#9650; 18% health multiplier included</p>
          </div>
          <div style={{ textAlign:'right' }}>
            <p style={{ fontSize:10, color:'var(--text-secondary)', marginBottom:3 }}>Monthly cost</p>
            <p style={{ fontSize:20, fontWeight:900, color:'#E10600' }}>&#8377;{monthly.toLocaleString('en-IN')}</p>
            <p style={{ fontSize:10, color:'var(--text-muted)', marginTop:2 }}>Total paid: &#8377;{total.toLocaleString('en-IN')}</p>
          </div>
        </div>
        <div style={{ height:8, background:'rgba(255,255,255,0.06)', borderRadius:4, overflow:'hidden' }}>
          <div style={{
            height:'100%', width:`${ratio*100}%`,
            background:'linear-gradient(90deg,#E10600,#FF4D6D)', borderRadius:4,
            transition:'width 0.6s cubic-bezier(0.4,0,0.2,1)',
            boxShadow:'0 0 12px rgba(225,6,0,0.45)',
          }}/>
        </div>
        <p style={{ fontSize:9, color:'var(--text-muted)', marginTop:9 }}>
          *Projected value based on consistent premium + 80+ health score. Not a guaranteed return.
        </p>
      </div>
    </div>
  );
}

const NAV_LINKS = [
  { label:'How It Works', href:'#how' },
  { label:'Plans',        href:'#plans' },
  { label:'Emergency',    href:'#emergency' },
  { label:'About',        href:'#about' },
];

const PAYMENTS = [
  { id:'daily',   icon:'☀️', label:'Daily',   amount:'₹40 – ₹200',    sub:'Perfect for gig workers & students', color:'#FFB300', bonus:'+2% bonus coins' },
  { id:'weekly',  icon:'📅', label:'Weekly',  amount:'₹280 – ₹1,400', sub:'Flexible and manageable',           color:'#38BDF8', bonus:'+5% bonus coins' },
  { id:'monthly', icon:'🗓️', label:'Monthly', amount:'₹1,200 – ₹6,000',sub:'Best for stable income',          color:'#00C853', bonus:'+10% bonus coins' },
];

const HOW_STEPS = [
  { n:'01', icon:'🛡️', title:'Choose Your Plan',         desc:'Pick a coverage amount that fits your family and budget. No paperwork required.' },
  { n:'02', icon:'💳', title:'Select Payment Frequency', desc:'Pay daily, weekly, or monthly. Even ₹50/day can protect your whole family.' },
  { n:'03', icon:'📈', title:'Stay Healthy and Grow',    desc:'Walk more, sleep better, stay consistent. Your coverage value grows automatically.' },
];

const TRUST = [
  { icon:'🔐', label:'Encrypted',   desc:'256-bit end-to-end security on all data' },
  { icon:'📋', label:'Transparent', desc:'Full coverage clarity, zero hidden clauses' },
  { icon:'🛡️', label:'Secure',     desc:'IRDAI compliant. Blockchain verified.' },
];

export default function LandingPage({ onGetStarted, onLogin, theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const isDark = theme !== 'light';

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const scrollTo = href => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div style={{ background:'var(--bg-main)', color:'var(--text-primary)', fontFamily:"'Inter',-apple-system,sans-serif", overflowX:'hidden', transition:'background 0.35s ease, color 0.35s ease' }}>

      {/* NAVBAR */}
      <nav style={{
        position:'fixed', top:0, left:0, right:0, zIndex:900,
        height:68, display:'flex', alignItems:'center', justifyContent:'space-between',
        padding:'0 clamp(16px,5vw,64px)',
        background: scrolled ? 'var(--nav-bg)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : 'none',
        transition:'all 0.35s ease',
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <div style={{
            width:36, height:36, borderRadius:10,
            background:'linear-gradient(135deg,#E10600,#FF4D6D)',
            display:'flex', alignItems:'center', justifyContent:'center',
            fontSize:18, fontWeight:900, color:'white',
          }}>S</div>
          <span style={{ fontSize:20, fontWeight:900, letterSpacing:'-0.5px' }}>SwasthPe</span>
        </div>

        <div style={{ display:'flex', alignItems:'center', gap:26 }}>
          {NAV_LINKS.map(l => (
            <button key={l.href} onClick={() => scrollTo(l.href)} style={{
              background:'none', border:'none', cursor:'pointer', fontSize:14, fontWeight:500,
              color:'rgba(255,255,255,0.6)', transition:'color 0.2s', padding:'4px 0',
            }}
              onMouseEnter={e => e.currentTarget.style.color='white'}
              onMouseLeave={e => e.currentTarget.style.color='rgba(255,255,255,0.6)'}
            >{l.label}</button>
          ))}
        </div>

        <div style={{ display:'flex', gap:10, alignItems:'center' }}>
          {toggleTheme && (
            <button onClick={toggleTheme} title={isDark ? 'Light Mode' : 'Dark Mode'} style={{
              width:38, height:38, borderRadius:'50%',
              background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)',
              border: isDark ? '1px solid rgba(255,255,255,0.15)' : '1px solid rgba(0,0,0,0.12)',
              display:'flex', alignItems:'center', justifyContent:'center',
              cursor:'pointer', fontSize:17, transition:'all 0.3s ease',
            }}>
              {isDark ? '☀️' : '🌙'}
            </button>
          )}
          <button onClick={onLogin} style={{
            padding:'8px 18px', borderRadius:999, fontSize:13, fontWeight:600,
            background:'transparent', border:`1px solid ${isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.18)'}`,
            color: isDark ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.75)', cursor:'pointer', transition:'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(225,6,0,0.45)'; e.currentTarget.style.color=isDark?'white':'#111'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor=isDark?'rgba(255,255,255,0.2)':'rgba(0,0,0,0.18)'; e.currentTarget.style.color=isDark?'rgba(255,255,255,0.8)':'rgba(0,0,0,0.75)'; }}
          >Login</button>
          <button onClick={onGetStarted} style={{
            padding:'8px 20px', borderRadius:999, fontSize:13, fontWeight:700,
            background:'linear-gradient(135deg,#E10600,#FF4D6D)', border:'none',
            color:'white', cursor:'pointer',
            boxShadow:'0 4px 16px rgba(225,6,0,0.35)', transition:'all 0.25s',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform='translateY(-1px)'; e.currentTarget.style.boxShadow='0 8px 24px rgba(225,6,0,0.55)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='0 4px 16px rgba(225,6,0,0.35)'; }}
          >Get Started</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        minHeight:'100dvh', display:'flex', flexDirection:'column',
        alignItems:'center', justifyContent:'center',
        padding:'clamp(100px,12vw,140px) clamp(16px,5vw,64px) 80px',
        position:'relative', overflow:'hidden',
      }}>
        <div style={{
          position:'absolute', top:'40%', left:'50%', transform:'translate(-50%,-50%)',
          width:'min(800px,90vw)', height:'min(800px,90vw)', borderRadius:'50%',
          background:'radial-gradient(ellipse,rgba(225,6,0,0.07) 0%,transparent 65%)',
          pointerEvents:'none',
        }}/>

        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,340px),1fr))',
          gap:'clamp(32px,5vw,72px)',
          alignItems:'center',
          maxWidth:1100, width:'100%', marginBottom:0,
        }}>
          <div style={{ textAlign:'center' }}>
            <div style={{
              display:'inline-flex', alignItems:'center', gap:8, marginBottom:24,
              background:'rgba(225,6,0,0.1)', border:'1px solid rgba(225,6,0,0.25)',
              borderRadius:999, padding:'6px 16px', animation:'slide-up 0.5s ease',
            }}>
              <span style={{ width:6, height:6, borderRadius:'50%', background:'#00C853', display:'inline-block', animation:'pulse-glow 2s infinite' }}/>
              <span style={{ fontSize:12, fontWeight:600, color: isDark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.65)' }}>India's First Health-Value Accumulation Platform</span>
            </div>

            <h1 style={{
              fontSize:'clamp(36px,6.5vw,80px)', fontWeight:900,
              lineHeight:1.06, letterSpacing:'-2.5px', marginBottom:22,
              animation:'slide-up 0.6s 0.1s both ease',
            }}>
              Health Protection<br/>
              <span style={{ background:'linear-gradient(135deg,#E10600,#FF4D6D)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
                That Grows With You
              </span>
            </h1>

            <p style={{
              fontSize:'clamp(15px,2vw,20px)', color:'var(--text-secondary)',
              maxWidth:480, lineHeight:1.75, marginBottom:38, margin:'0 auto 38px',
              animation:'slide-up 0.6s 0.2s both ease',
            }}>
              Pay daily, weekly, or monthly.<br/>Stay healthy. Watch your coverage grow.
            </p>

            <div style={{ display:'flex', gap:12, flexWrap:'wrap', justifyContent:'center', marginBottom:18, animation:'slide-up 0.6s 0.3s both ease' }}>
              <button onClick={onGetStarted} style={{
                padding:'15px 38px', borderRadius:999, fontSize:16, fontWeight:800,
                background:'linear-gradient(135deg,#E10600,#FF4D6D)',
                border:'none', color:'white', cursor:'pointer',
                boxShadow:'0 6px 28px rgba(225,6,0,0.45)', transition:'all 0.25s ease',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 12px 40px rgba(225,6,0,0.65)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='0 6px 28px rgba(225,6,0,0.45)'; }}
              >Get Protected Today</button>
              <button onClick={() => scrollTo('#how')} style={{
                padding:'15px 32px', borderRadius:999, fontSize:15, fontWeight:600,
                background:'transparent', border:`1px solid ${isDark?'rgba(255,255,255,0.2)':'rgba(0,0,0,0.18)'}`,
                color: isDark ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.7)', cursor:'pointer', transition:'all 0.2s ease',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(225,6,0,0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor=isDark?'rgba(255,255,255,0.2)':'rgba(0,0,0,0.18)'; }}
              >See How It Works</button>
            </div>
          </div>

          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:16 }}>
            <div style={{
              width:'100%', maxWidth:400, borderRadius:24, overflow:'hidden',
              boxShadow:'0 24px 64px rgba(225,6,0,0.18), 0 8px 32px rgba(0,0,0,0.3)',
              border:'1px solid rgba(225,6,0,0.18)',
              animation:'float 4s ease-in-out infinite',
            }}>
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&h=500&auto=format&fit=crop&q=80"
                alt="Health Technology"
                style={{ width:'100%', height:340, objectFit:'cover', display:'block' }}
              />
              <div style={{
                padding:'18px 20px',
                background: isDark ? 'rgba(14,14,14,0.96)' : 'rgba(245,247,250,0.98)',
                display:'flex', justifyContent:'space-around',
              }}>
                {[{ v:'78', l:'Health Score' }, { v:'₹5.9L', l:'Coverage' }, { v:'45d', l:'Streak' }].map(s => (
                  <div key={s.l} style={{ textAlign:'center' }}>
                    <p style={{ fontSize:18, fontWeight:900, color:'#E10600' }}>{s.v}</p>
                    <p style={{ fontSize:10, color:'var(--text-muted)', fontWeight:500 }}>{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display:'flex', gap:10, flexWrap:'wrap', justifyContent:'center' }}>
              {[
                { img:'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=60&h=60&auto=format&fit=crop&crop=face&q=80', name:'Dr. Priya' },
                { img:'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=60&h=60&auto=format&fit=crop&crop=face&q=80', name:'Dr. Arjun' },
                { img:'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=60&h=60&auto=format&fit=crop&crop=face&q=80', name:'Dr. Sneha' },
              ].map(d => (
                <div key={d.name} style={{ textAlign:'center' }}>
                  <div style={{ width:46, height:46, borderRadius:'50%', overflow:'hidden', border:'2px solid rgba(225,6,0,0.35)', margin:'0 auto 4px' }}>
                    <img src={d.img} alt={d.name} style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }} />
                  </div>
                  <p style={{ fontSize:9, color:'var(--text-muted)', fontWeight:500 }}>{d.name}</p>
                </div>
              ))}
              <div style={{ textAlign:'center', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
                <div style={{ width:46, height:46, borderRadius:'50%', background:'var(--primary-glow)', border:'2px solid rgba(225,6,0,0.35)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:700, color:'#E10600', margin:'0 auto 4px' }}>+82</div>
                <p style={{ fontSize:9, color:'var(--text-muted)', fontWeight:500 }}>Doctors</p>
              </div>
            </div>
          </div>
        </div>

        <p style={{ fontSize:12, color:'var(--text-muted)', animation:'slide-up 0.6s 0.38s both ease' }}>
          Already a member?{' '}
          <span onClick={onLogin} style={{ color:'#E10600', cursor:'pointer', fontWeight:600, textDecoration:'underline' }}>Login to your secure portal</span>
        </p>

        <div style={{ display:'flex', gap:22, marginTop:14, flexWrap:'wrap', justifyContent:'center', animation:'slide-up 0.6s 0.44s both ease' }}>
          {['Secure','Transparent','Instant Support'].map(t => (
            <span key={t} style={{ fontSize:11, color:'var(--text-muted)', display:'flex', alignItems:'center', gap:5 }}>
              <span style={{ color:'#00C853', fontSize:8 }}>&#9679;</span>{t}
            </span>
          ))}
        </div>

        <div style={{ marginTop:52, width:'100%', maxWidth:560, animation:'slide-up 0.8s 0.5s both ease' }}>
          <p style={{ fontSize:10, color:'var(--text-muted)', marginBottom:10, letterSpacing:'2px', textTransform:'uppercase' }}>Live Coverage Growth Preview</p>
          <AnimatedGrowthChart/>
        </div>
      </section>

      {/* WHAT IS SWASTHPE */}
      <section id="about" style={{ padding:'clamp(64px,8vw,108px) clamp(16px,6vw,80px)', background:'var(--bg-section-subtle)' }}>
        <RevealSection>
          <div style={{ textAlign:'center', maxWidth:760, margin:'0 auto' }}>
            <p style={{ fontSize:11, fontWeight:700, color:'#E10600', letterSpacing:'3px', textTransform:'uppercase', marginBottom:12 }}>What Is SwasthPe?</p>
            <h2 style={{ fontSize:'clamp(26px,4vw,52px)', fontWeight:900, lineHeight:1.12, letterSpacing:'-1.5px', marginBottom:20 }}>
              Smart health protection.<br/>Simple as it sounds.
            </h2>
            <p style={{ fontSize:'clamp(14px,1.6vw,17px)', color:'var(--text-secondary)', lineHeight:1.85, maxWidth:580, margin:'0 auto 44px' }}>
              SwasthPe is a smart health protection app. You pay small premiums. You earn health rewards. Your coverage value grows when you stay healthy. No paperwork. No confusion. Just protection.
            </p>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(170px,1fr))', gap:16 }}>
              {[
                { icon:'💊', label:'No Paperwork',    desc:'Digital-first claims and policy' },
                { icon:'📈', label:'Coverage Grows',  desc:'Health rewards boost your protection' },
                { icon:'⚡', label:'Instant Support', desc:'Emergency at the tap of a button' },
                { icon:'🪙', label:'Earn Rewards',    desc:'Stay healthy, earn SwasthCoins' },
              ].map(f => (
                <div key={f.label} style={{
                  background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)',
                  borderRadius:20, padding:'22px 16px', textAlign:'center', transition:'all 0.25s ease',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(225,6,0,0.3)'; e.currentTarget.style.transform='translateY(-4px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.07)'; e.currentTarget.style.transform='none'; }}
                >
                  <div style={{ fontSize:30, marginBottom:10 }}>{f.icon}</div>
                  <p style={{ fontSize:14, fontWeight:700, marginBottom:5 }}>{f.label}</p>
                  <p style={{ fontSize:12, color:'var(--text-secondary)', lineHeight:1.55 }}>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>

      {/* FLEXIBLE PAYMENTS */}
      <section id="plans" style={{ padding:'clamp(64px,8vw,108px) clamp(16px,6vw,80px)' }}>
        <RevealSection>
          <div style={{ maxWidth:960, margin:'0 auto' }}>
            <div style={{ textAlign:'center', marginBottom:52 }}>
              <p style={{ fontSize:11, fontWeight:700, color:'#E10600', letterSpacing:'3px', textTransform:'uppercase', marginBottom:12 }}>Flexible Payments</p>
              <h2 style={{ fontSize:'clamp(26px,4vw,52px)', fontWeight:900, lineHeight:1.12, letterSpacing:'-1.5px', marginBottom:14 }}>Pay the Way You're Comfortable</h2>
              <p style={{ fontSize:'clamp(14px,1.6vw,17px)', color:'var(--text-secondary)', maxWidth:500, margin:'0 auto' }}>
                Even ₹40–₹50 per day can protect you and your family. You choose. We adjust.
              </p>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:20 }}>
              {PAYMENTS.map((p, i) => (
                <RevealSection key={p.id} delay={i*0.12}>
                  <div style={{
                    background:'rgba(255,255,255,0.03)', border:`1px solid ${p.color}22`,
                    borderRadius:24, padding:30, textAlign:'center', transition:'all 0.3s ease',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background=`${p.color}08`; e.currentTarget.style.borderColor=`${p.color}44`; e.currentTarget.style.transform='translateY(-5px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor=`${p.color}22`; e.currentTarget.style.transform='none'; }}
                  >
                    <div style={{ fontSize:38, marginBottom:14 }}>{p.icon}</div>
                    <p style={{ fontSize:21, fontWeight:900, marginBottom:6 }}>{p.label}</p>
                    <p style={{ fontSize:22, fontWeight:900, color:p.color, marginBottom:10 }}>{p.amount}</p>
                    <p style={{ fontSize:13, color:'var(--text-secondary)', marginBottom:16, lineHeight:1.55 }}>{p.sub}</p>
                    <div style={{
                      display:'inline-block', background:`${p.color}15`,
                      border:`1px solid ${p.color}30`, borderRadius:999,
                      padding:'4px 14px', fontSize:11, fontWeight:700, color:p.color,
                    }}>{p.bonus}</div>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>

      {/* COVERAGE GROWS */}
      <section style={{ padding:'clamp(64px,8vw,108px) clamp(16px,6vw,80px)', background:'var(--bg-section-subtle)' }}>
        <RevealSection>
          <div style={{ maxWidth:960, margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:52, alignItems:'center' }}>
            <div>
              <p style={{ fontSize:11, fontWeight:700, color:'#E10600', letterSpacing:'3px', textTransform:'uppercase', marginBottom:12 }}>Coverage That Grows</p>
              <h2 style={{ fontSize:'clamp(24px,3.5vw,46px)', fontWeight:900, lineHeight:1.12, letterSpacing:'-1.5px', marginBottom:20 }}>Your Protection Value Can Increase</h2>
              <p style={{ fontSize:'clamp(14px,1.5vw,16px)', color:'var(--text-secondary)', lineHeight:1.82, marginBottom:28 }}>
                It is not just insurance. It is protection that improves with your health.
              </p>
              {[
                { icon:'🏃', text:'Stay active and hit daily step goals' },
                { icon:'😴', text:'Maintain good sleep and health score' },
                { icon:'💳', text:'Pay on time, earn loyalty bonuses' },
              ].map(it => (
                <div key={it.text} style={{ display:'flex', gap:12, alignItems:'center', marginBottom:14 }}>
                  <div style={{
                    width:40, height:40, borderRadius:12, flexShrink:0,
                    background:'rgba(0,200,83,0.1)', border:'1px solid rgba(0,200,83,0.2)',
                    display:'flex', alignItems:'center', justifyContent:'center', fontSize:19,
                  }}>{it.icon}</div>
                  <p style={{ fontSize:14, color:'rgba(255,255,255,0.68)', fontWeight:500 }}>
                    <span style={{ color:'#00C853', fontWeight:800, marginRight:6 }}>✔</span>{it.text}
                  </p>
                </div>
              ))}
              <div style={{
                marginTop:24, background:'rgba(0,200,83,0.05)', border:'1px solid rgba(0,200,83,0.14)',
                borderRadius:16, padding:'16px 18px',
              }}>
                <p style={{ fontSize:13, fontWeight:700, color:'#00C853', marginBottom:5 }}>Coverage Growth Example</p>
                <p style={{ fontSize:13, color:'var(--text-secondary)', lineHeight:1.65 }}>
                  Base: ₹5,00,000 → After 1 year with 80+ health score → <strong style={{ color:'white' }}>₹5,90,000</strong><br/>
                  <span style={{ fontSize:11, opacity:0.65 }}>1.18× Protection Multiplier applied</span>
                </p>
              </div>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              {[
                { label:'Base Coverage',      value:'₹5,00,000', color:'var(--text-secondary)', w:62  },
                { label:'Staking Rewards',    value:'+₹30,000',  color:'#38BDF8',              w:74  },
                { label:'Health Score Bonus', value:'+₹25,000',  color:'#00C853',              w:82  },
                { label:'No-Claim Bonus',     value:'+₹20,000',  color:'#FFB300',              w:90  },
                { label:'Effective Coverage', value:'₹5,90,000', color:'#E10600',              w:100, bold:true },
              ].map((row, i) => (
                <RevealSection key={row.label} delay={i*0.08}>
                  <div style={{
                    background: row.bold ? 'rgba(225,6,0,0.06)' : 'rgba(255,255,255,0.025)',
                    border: `1px solid ${row.bold ? 'rgba(225,6,0,0.22)' : 'rgba(255,255,255,0.07)'}`,
                    borderRadius:14, padding:'13px 16px',
                  }}>
                    <div style={{ display:'flex', justifyContent:'space-between', marginBottom:7 }}>
                      <span style={{ fontSize:13, fontWeight:row.bold?800:500, color:row.bold?'white':'rgba(255,255,255,0.55)' }}>{row.label}</span>
                      <span style={{ fontSize:14, fontWeight:800, color:row.color }}>{row.value}</span>
                    </div>
                    <div style={{ height:4, background:'rgba(255,255,255,0.06)', borderRadius:2, overflow:'hidden' }}>
                      <div style={{ height:'100%', width:`${row.w}%`, background:`linear-gradient(90deg,${row.color}80,${row.color})`, borderRadius:2 }}/>
                    </div>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>

      {/* EMERGENCY */}
      <section id="emergency" style={{ padding:'clamp(64px,8vw,108px) clamp(16px,6vw,80px)' }}>
        <RevealSection>
          <div style={{ maxWidth:900, margin:'0 auto', textAlign:'center' }}>
            <p style={{ fontSize:11, fontWeight:700, color:'#E10600', letterSpacing:'3px', textTransform:'uppercase', marginBottom:12 }}>Emergency Support</p>
            <h2 style={{ fontSize:'clamp(26px,4vw,52px)', fontWeight:900, lineHeight:1.12, letterSpacing:'-1.5px', marginBottom:14 }}>Help When You Need It Most</h2>
            <p style={{ fontSize:'clamp(14px,1.6vw,17px)', color:'var(--text-secondary)', marginBottom:44 }}>
              One tap. Fast response. Real-time tracking.<br/>Because emergencies don't wait.
            </p>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(290px,1fr))', gap:20, textAlign:'left' }}>
              {[
                { icon:'🚑', title:'Road Ambulance', desc:'Nearest ambulance dispatched instantly. Live GPS tracking. Average arrival under 10 minutes in covered areas.', cost:'₹4,999', badge:'Covered under standard plans', bcolor:'#00C853', img:'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=500&h=200&auto=format&fit=crop&q=75' },
                { icon:'✈️', title:'Air Ambulance',  desc:'Premium medical evacuation for critical emergencies. Modern air-medical transport for long-distance life-saving response.', cost:'₹24,999+', badge:'Premium Coverage', bcolor:'#a78bfa', img:'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=500&h=200&auto=format&fit=crop&q=75' },
              ].map(card => (
                <div key={card.title} style={{
                  background:'var(--bg-card)', border:'1px solid rgba(225,6,0,0.14)',
                  borderRadius:24, overflow:'hidden', transition:'all 0.3s ease',
                  position:'relative',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(225,6,0,0.35)'; e.currentTarget.style.transform='translateY(-5px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(225,6,0,0.14)'; e.currentTarget.style.transform='none'; }}
                >
                  <div style={{ position:'relative', height:160, overflow:'hidden' }}>
                    <img src={card.img} alt={card.title} style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }} />
                    <div style={{ position:'absolute', inset:0, background:'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(14,14,14,0.85) 100%)' }}/>
                    <div style={{ position:'absolute', bottom:14, left:20, display:'flex', alignItems:'center', gap:10 }}>
                      <span style={{ fontSize:28 }}>{card.icon}</span>
                      <p style={{ fontSize:20, fontWeight:900, color:'white', textShadow:'0 2px 8px rgba(0,0,0,0.5)' }}>{card.title}</p>
                    </div>
                  </div>
                  <div style={{ padding:'18px 22px 22px' }}>
                    <p style={{ fontSize:14, color:'var(--text-secondary)', lineHeight:1.72, marginBottom:16 }}>{card.desc}</p>
                    <div style={{ display:'flex', gap:10, alignItems:'center', flexWrap:'wrap' }}>
                      <span style={{ fontSize:20, fontWeight:900, color:'#E10600' }}>{card.cost}</span>
                      <span style={{ fontSize:10, fontWeight:700, borderRadius:999, padding:'3px 11px', background:`${card.bcolor}15`, color:card.bcolor, border:`1px solid ${card.bcolor}30` }}>{card.badge}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>

      {/* FAMILY */}
      <section style={{ padding:'clamp(64px,8vw,108px) clamp(16px,6vw,80px)', background:'var(--bg-section-subtle)' }}>
        <RevealSection>
          <div style={{ maxWidth:960, margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:52, alignItems:'center' }}>
            <div>
              <p style={{ fontSize:11, fontWeight:700, color:'#E10600', letterSpacing:'3px', textTransform:'uppercase', marginBottom:12 }}>Family Protection</p>
              <h2 style={{ fontSize:'clamp(24px,3.5vw,46px)', fontWeight:900, lineHeight:1.12, letterSpacing:'-1.5px', marginBottom:18 }}>Protect Your Whole Family</h2>
              <p style={{ fontSize:'clamp(14px,1.5vw,16px)', color:'var(--text-secondary)', lineHeight:1.82, marginBottom:28 }}>
                Add parents, spouse, and children. Track everyone's health in one place. Stay stress-free knowing your entire family is covered.
              </p>
              {['Add unlimited family members','Individual health score tracking','Shared emergency access','Family bundle savings up to 30%'].map(f => (
                <div key={f} style={{ display:'flex', gap:10, alignItems:'center', marginBottom:13 }}>
                  <span style={{ color:'#00C853', fontSize:17, fontWeight:700, flexShrink:0 }}>✓</span>
                  <span style={{ fontSize:14, color:'rgba(255,255,255,0.65)' }}>{f}</span>
                </div>
              ))}
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
              {[
                { role:'Self',   score:78, icon:'🧑', color:'#E10600' },
                { role:'Spouse', score:84, icon:'👩', color:'#38BDF8' },
                { role:'Father', score:65, icon:'👴', color:'#FFB300', alert:true },
                { role:'Child',  score:92, icon:'👧', color:'#00C853' },
              ].map(m => (
                <div key={m.role} style={{
                  background:'rgba(255,255,255,0.03)', border:`1px solid ${m.color}22`,
                  borderRadius:18, padding:18, textAlign:'center', position:'relative', transition:'all 0.25s ease',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor=`${m.color}44`; e.currentTarget.style.transform='translateY(-3px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor=`${m.color}22`; e.currentTarget.style.transform='none'; }}
                >
                  {m.alert && <div style={{ position:'absolute', top:9, right:10, width:8, height:8, borderRadius:'50%', background:'#FFB300', animation:'pulse-glow 1.5s infinite' }}/>}
                  <div style={{ fontSize:30, marginBottom:7 }}>{m.icon}</div>
                  <p style={{ fontSize:12, fontWeight:700, marginBottom:4 }}>{m.role}</p>
                  <p style={{ fontSize:24, fontWeight:900, color:m.color, lineHeight:1 }}>{m.score}</p>
                  <p style={{ fontSize:9, color:'var(--text-muted)', marginTop:3 }}>Health Score</p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>

      {/* SMART HEALTH */}
      <section style={{ padding:'clamp(64px,8vw,108px) clamp(16px,6vw,80px)' }}>
        <RevealSection>
          <div style={{ maxWidth:960, margin:'0 auto', textAlign:'center' }}>
            <p style={{ fontSize:11, fontWeight:700, color:'#E10600', letterSpacing:'3px', textTransform:'uppercase', marginBottom:12 }}>Smart Health System</p>
            <h2 style={{ fontSize:'clamp(26px,4vw,52px)', fontWeight:900, lineHeight:1.12, letterSpacing:'-1.5px', marginBottom:14 }}>We Reward Healthy Living</h2>
            <p style={{ fontSize:'clamp(14px,1.6vw,17px)', color:'var(--text-secondary)', marginBottom:48 }}>
              Walk more. Sleep better. Stay consistent.<br/>Earn SwasthCoins and grow your protection.
            </p>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(175px,1fr))', gap:16 }}>
              {[
                { icon:'👟', label:'Walk More',       sub:'10,000 steps = +50 SPT',      color:'#00C853' },
                { icon:'😴', label:'Sleep Better',    sub:'7+ hours quality sleep = +30 SPT', color:'#a78bfa' },
                { icon:'🥗', label:'Eat Healthy',     sub:'Log all meals = +20 SPT',     color:'#FFB300' },
                { icon:'💓', label:'Monitor Health',  sub:'Regular checkups = +200 SPT', color:'#FF4D6D' },
                { icon:'🔥', label:'Stay Consistent', sub:'30-day streak = +500 SPT',    color:'#E10600' },
              ].map(it => (
                <div key={it.label} style={{
                  background:'rgba(255,255,255,0.03)', border:`1px solid ${it.color}20`,
                  borderRadius:20, padding:'22px 14px', transition:'all 0.3s ease',
                }}
                  onMouseEnter={e => { e.currentTarget.style.background=`${it.color}07`; e.currentTarget.style.transform='translateY(-5px)'; e.currentTarget.style.borderColor=`${it.color}40`; }}
                  onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,0.03)'; e.currentTarget.style.transform='none'; e.currentTarget.style.borderColor=`${it.color}20`; }}
                >
                  <div style={{ fontSize:32, marginBottom:10 }}>{it.icon}</div>
                  <p style={{ fontSize:14, fontWeight:700, color:it.color, marginBottom:6 }}>{it.label}</p>
                  <p style={{ fontSize:11, color:'var(--text-secondary)', lineHeight:1.55 }}>{it.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>

      {/* TRUST */}
      <section style={{ padding:'clamp(48px,6vw,80px) clamp(16px,6vw,80px)', background:'var(--bg-section-subtle)' }}>
        <RevealSection>
          <div style={{ maxWidth:740, margin:'0 auto', textAlign:'center' }}>
            <h2 style={{ fontSize:'clamp(22px,3.2vw,42px)', fontWeight:900, letterSpacing:'-1px', marginBottom:42 }}>Your Safety Is Our Priority</h2>
            <div style={{ display:'flex', gap:20, justifyContent:'center', flexWrap:'wrap' }}>
              {TRUST.map(t => (
                <div key={t.label} style={{
                  flex:'1 1 190px', maxWidth:230,
                  background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)',
                  borderRadius:22, padding:'26px 20px', textAlign:'center', transition:'all 0.25s ease',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(225,6,0,0.25)'; e.currentTarget.style.transform='translateY(-4px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.07)'; e.currentTarget.style.transform='none'; }}
                >
                  <div style={{ fontSize:34, marginBottom:12 }}>{t.icon}</div>
                  <p style={{ fontSize:15, fontWeight:700, marginBottom:7 }}>{t.label}</p>
                  <p style={{ fontSize:12, color:'var(--text-secondary)', lineHeight:1.55 }}>{t.desc}</p>
                </div>
              ))}
            </div>
            <p style={{ marginTop:28, fontSize:11, color:'var(--text-muted)' }}>IRDAI Compliant Placeholder · Blockchain Verified · ISO 27001 Data Security</p>
          </div>
        </RevealSection>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" style={{ padding:'clamp(64px,8vw,108px) clamp(16px,6vw,80px)' }}>
        <RevealSection>
          <div style={{ maxWidth:960, margin:'0 auto', textAlign:'center' }}>
            <p style={{ fontSize:11, fontWeight:700, color:'#E10600', letterSpacing:'3px', textTransform:'uppercase', marginBottom:12 }}>How It Works</p>
            <h2 style={{ fontSize:'clamp(26px,4vw,52px)', fontWeight:900, lineHeight:1.12, letterSpacing:'-1.5px', marginBottom:10 }}>Three Steps to Protection</h2>
            <p style={{ fontSize:16, color:'var(--text-secondary)', marginBottom:52 }}>That's it.</p>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))', gap:22 }}>
              {HOW_STEPS.map((s, i) => (
                <RevealSection key={s.n} delay={i*0.14}>
                  <div style={{
                    background:'rgba(255,255,255,0.03)', border:'1px solid rgba(225,6,0,0.14)',
                    borderRadius:24, padding:'28px 24px', transition:'all 0.3s ease',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(225,6,0,0.35)'; e.currentTarget.style.transform='translateY(-5px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(225,6,0,0.14)'; e.currentTarget.style.transform='none'; }}
                  >
                    <div style={{
                      display:'inline-flex', width:44, height:44, borderRadius:14, marginBottom:18,
                      background:'rgba(225,6,0,0.1)', border:'1px solid rgba(225,6,0,0.25)',
                      alignItems:'center', justifyContent:'center', fontSize:11, fontWeight:900, color:'#E10600', letterSpacing:'1px',
                    }}>{s.n}</div>
                    <div style={{ fontSize:34, marginBottom:14 }}>{s.icon}</div>
                    <p style={{ fontSize:18, fontWeight:800, marginBottom:10 }}>{s.title}</p>
                    <p style={{ fontSize:14, color:'var(--text-secondary)', lineHeight:1.7 }}>{s.desc}</p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>

      {/* CALCULATOR */}
      <section style={{ padding:'clamp(64px,8vw,108px) clamp(16px,6vw,80px)', background:'var(--bg-section-subtle)' }}>
        <RevealSection>
          <div style={{ textAlign:'center', marginBottom:44 }}>
            <p style={{ fontSize:11, fontWeight:700, color:'#E10600', letterSpacing:'3px', textTransform:'uppercase', marginBottom:12 }}>Coverage Calculator</p>
            <h2 style={{ fontSize:'clamp(26px,4vw,52px)', fontWeight:900, lineHeight:1.12, letterSpacing:'-1.5px', marginBottom:14 }}>See How Your Coverage Can Grow</h2>
            <p style={{ fontSize:'clamp(14px,1.6vw,17px)', color:'var(--text-secondary)', maxWidth:500, margin:'0 auto' }}>Enter your daily contribution. We'll show you the projected protection value.</p>
          </div>
          <CoverageCalculator/>
        </RevealSection>
      </section>

      {/* FINAL CTA */}
      <section style={{
        padding:'clamp(80px,10vw,130px) clamp(16px,6vw,80px)', textAlign:'center',
        background:'linear-gradient(180deg,rgba(14,14,14,0) 0%,rgba(225,6,0,0.05) 50%,rgba(14,14,14,0) 100%)',
      }}>
        <RevealSection>
          <div style={{ maxWidth:620, margin:'0 auto' }}>
            <h2 style={{ fontSize:'clamp(32px,5.5vw,68px)', fontWeight:900, lineHeight:1.08, letterSpacing:'-2.5px', marginBottom:20 }}>
              Ready to Protect<br/>Your Future?
            </h2>
            <p style={{ fontSize:'clamp(14px,1.6vw,18px)', color:'var(--text-secondary)', marginBottom:38, lineHeight:1.7 }}>Simple. Flexible. Growing Protection.</p>
            <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap', marginBottom:18 }}>
              <button onClick={onGetStarted} style={{
                padding:'16px 44px', borderRadius:999, fontSize:16, fontWeight:800,
                background:'linear-gradient(135deg,#E10600,#FF4D6D)',
                border:'none', color:'white', cursor:'pointer',
                boxShadow:'0 8px 32px rgba(225,6,0,0.5)', transition:'all 0.25s ease',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform='translateY(-3px) scale(1.02)'; e.currentTarget.style.boxShadow='0 14px 44px rgba(225,6,0,0.65)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='0 8px 32px rgba(225,6,0,0.5)'; }}
              >Start with ₹50 Today</button>
              <button onClick={onLogin} style={{
                padding:'16px 36px', borderRadius:999, fontSize:15, fontWeight:600,
                background:'transparent', border:'1px solid rgba(255,255,255,0.2)',
                color:'rgba(255,255,255,0.75)', cursor:'pointer', transition:'all 0.2s ease',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(225,6,0,0.4)'; e.currentTarget.style.color='white'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.2)'; e.currentTarget.style.color='rgba(255,255,255,0.75)'; }}
              >Member Login</button>
            </div>
            <p style={{ fontSize:11, color:'var(--text-muted)' }}>No credit card required · Cancel anytime · IRDAI guidelines apply</p>
          </div>
        </RevealSection>
      </section>

      {/* FOOTER */}
      <footer style={{
        borderTop:'1px solid var(--border)',
        padding:'28px clamp(16px,6vw,80px)',
        display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:14,
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <div style={{ width:28, height:28, borderRadius:8, background:'linear-gradient(135deg,#E10600,#FF4D6D)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, fontWeight:900, color:'white' }}>S</div>
          <span style={{ fontSize:15, fontWeight:800 }}>SwasthPe</span>
        </div>
        <div style={{ display:'flex', gap:22, flexWrap:'wrap' }}>
          {['Privacy Policy','Terms of Service','Contact Us'].map(l => (
            <span key={l} style={{ fontSize:12, color:'rgba(255,255,255,0.35)', cursor:'pointer', transition:'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color='rgba(255,255,255,0.65)'}
              onMouseLeave={e => e.currentTarget.style.color='rgba(255,255,255,0.35)'}
            >{l}</span>
          ))}
        </div>
        <p style={{ fontSize:11, color:'var(--text-muted)' }}>© 2026 SwasthPe Technologies. All rights reserved.</p>
      </footer>

      {/* MOBILE STICKY BAR */}
      <div style={{
        position:'fixed', bottom:0, left:0, right:0, zIndex:800,
        background:'var(--mobile-sticky-bg)', backdropFilter:'blur(16px)',
        borderTop:'1px solid var(--border)',
        padding:'12px 16px 20px', display:'flex', gap:10,
      }}>
        <button onClick={onGetStarted} style={{
          flex:1, padding:'14px 0', borderRadius:999, fontSize:14, fontWeight:800,
          background:'linear-gradient(135deg,#E10600,#FF4D6D)', border:'none', color:'white', cursor:'pointer',
        }}>Get Started</button>
        <button onClick={onLogin} style={{
          flex:1, padding:'14px 0', borderRadius:999, fontSize:14, fontWeight:600,
          background:'transparent', border:'1px solid rgba(255,255,255,0.22)', color:'white', cursor:'pointer',
        }}>Login</button>
      </div>

      <style>{`
        @media(min-width:768px){
          .lp-mobile-bar { display:none !important; }
          nav > div:nth-child(2) { display:flex !important; }
        }
        @media(max-width:767px){
          nav > div:nth-child(2) { display:none !important; }
        }
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance:none; width:20px; height:20px; border-radius:50%;
          background:linear-gradient(135deg,#E10600,#FF4D6D); cursor:pointer;
          border:2px solid #0E0E0E; box-shadow:0 0 8px rgba(225,6,0,0.5);
        }
        input[type=range]::-moz-range-thumb {
          width:20px; height:20px; border-radius:50%;
          background:linear-gradient(135deg,#E10600,#FF4D6D); cursor:pointer; border:2px solid #0E0E0E;
        }
      `}</style>
    </div>
  );
}
