import { useState } from 'react';

const doctors = [
  { id: 1, name: 'Dr. Priya Sharma',  spec: 'Cardiologist',  exp: '12 yrs', rating: 4.9, reviews: 1240, fee: 500, avail: 'Available Now', tag: 'Top Rated', img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&auto=format&fit=crop&crop=face&q=80' },
  { id: 2, name: 'Dr. Arjun Mehta',   spec: 'Neurologist',   exp: '15 yrs', rating: 4.8, reviews: 980,  fee: 700, avail: 'Next: 3 PM',    tag: 'Expert',    img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&auto=format&fit=crop&crop=face&q=80' },
  { id: 3, name: 'Dr. Sneha Patel',   spec: 'Dermatologist', exp: '8 yrs',  rating: 4.7, reviews: 2100, fee: 400, avail: 'Available Now', tag: 'Popular',   img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100&h=100&auto=format&fit=crop&crop=face&q=80' },
  { id: 4, name: 'Dr. Rahul Gupta',   spec: 'Orthopedist',   exp: '20 yrs', rating: 4.9, reviews: 3400, fee: 800, avail: 'Next: 5 PM',    tag: 'Senior',    img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=100&h=100&auto=format&fit=crop&crop=face&q=80' },
  { id: 5, name: 'Dr. Kavya Reddy',   spec: 'Pediatrician',  exp: '10 yrs', rating: 4.8, reviews: 1560, fee: 450, avail: 'Available Now', tag: 'Trusted',   img: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=100&h=100&auto=format&fit=crop&crop=face&q=80' },
  { id: 6, name: 'Dr. Vikram Singh',  spec: 'Psychiatrist',  exp: '18 yrs', rating: 4.7, reviews: 890,  fee: 900, avail: 'Next: 6 PM',    tag: 'Expert',    img: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=100&h=100&auto=format&fit=crop&crop=face&q=80' },
];

const specialties = ['All', 'Cardiologist', 'Neurologist', 'Dermatologist', 'Orthopedist', 'Pediatrician'];

function BookingModal({ doctor, onClose }) {
  const [selected, setSelected] = useState(null);
  const slots = ['9:00 AM', '10:30 AM', '12:00 PM', '3:00 PM', '5:00 PM', '6:30 PM'];

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 500,
      background: 'rgba(0,0,0,0.7)',
      backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'flex-end',
      animation: 'fade-in 0.2s ease',
    }} onClick={onClose}>
      <div style={{
        width: '100%', maxWidth: 540, margin: '0 auto',
        background: 'var(--bg-surface)',
        borderRadius: '24px 24px 0 0',
        padding: '24px 20px 32px',
        border: '1px solid var(--border)',
        animation: 'slide-up 0.3s ease',
      }} onClick={(e) => e.stopPropagation()}>
        <div style={{ width: 40, height: 4, background: 'var(--border)', borderRadius: 4, margin: '0 auto 20px' }} />
        <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 20 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 'var(--radius-lg)',
            border: '1.5px solid var(--border-active)',
            overflow: 'hidden', flexShrink: 0, background: 'var(--primary-glow)',
          }}>
            <img src={doctor.img} alt={doctor.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              onError={e => { e.target.style.display='none'; e.target.parentNode.textContent='👨‍⚕️'; }}
            />
          </div>
          <div>
            <p style={{ fontSize: 16, fontWeight: 700 }}>{doctor.name}</p>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{doctor.spec} · {doctor.exp} exp</p>
            <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--primary)', marginTop: 2 }}>₹{doctor.fee} / session</p>
          </div>
        </div>
        <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12, color: 'var(--text-secondary)' }}>Select Time Slot</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 20 }}>
          {slots.map((slot) => (
            <button key={slot} onClick={() => setSelected(slot)} style={{
              padding: '10px 8px', borderRadius: 'var(--radius-md)',
              background: selected === slot ? 'var(--primary-glow)' : 'var(--bg-card)',
              border: `1px solid ${selected === slot ? 'var(--primary)' : 'var(--border)'}`,
              color: selected === slot ? 'var(--primary)' : 'var(--text-secondary)',
              fontSize: 13, fontWeight: 500, cursor: 'pointer',
              transition: 'all var(--duration-fast) var(--transition)',
            }}>{slot}</button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn-ghost" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
          <button
            className="btn-primary"
            style={{ flex: 2, opacity: selected ? 1 : 0.5, cursor: selected ? 'pointer' : 'not-allowed' }}
            disabled={!selected}
          >
            📅 Confirm Booking
          </button>
        </div>
      </div>
    </div>
  );
}

export default function DoctorConsultation() {
  const [filter, setFilter] = useState('All');
  const [booking, setBooking] = useState(null);
  const [search, setSearch] = useState('');

  const filtered = doctors.filter((d) =>
    (filter === 'All' || d.spec === filter) &&
    (d.name.toLowerCase().includes(search.toLowerCase()) || d.spec.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ padding: '16px 16px calc(var(--nav-height) + 24px)' }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Consult a Doctor</h1>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16 }}>Expert care, delivered instantly</p>

        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          background: 'var(--bg-card)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius-full)', padding: '10px 16px', marginBottom: 14,
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search doctors, specialties..."
            style={{
              background: 'none', border: 'none', color: 'var(--text-primary)',
              fontSize: 14, flex: 1, minWidth: 0,
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4, marginBottom: 16, scrollbarWidth: 'none' }}>
          {specialties.map((sp) => (
            <button key={sp} onClick={() => setFilter(sp)} style={{
              padding: '7px 16px', borderRadius: 'var(--radius-full)',
              background: filter === sp ? 'var(--primary-gradient)' : 'var(--bg-card)',
              border: `1px solid ${filter === sp ? 'transparent' : 'var(--border)'}`,
              color: filter === sp ? 'white' : 'var(--text-secondary)',
              fontSize: 12, fontWeight: 500, cursor: 'pointer', whiteSpace: 'nowrap',
              transition: 'all var(--duration-fast) var(--transition)',
            }}>{sp}</button>
          ))}
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 14,
        }}>
          {filtered.map((doc) => (
            <div key={doc.id} className="glass-card" style={{
              padding: 18,
              transition: 'all var(--duration-normal) var(--transition)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 8px 32px rgba(225,6,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 14 }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 'var(--radius-md)',
                  border: '1.5px solid var(--border-active)',
                  overflow: 'hidden', flexShrink: 0,
                  background: 'var(--primary-glow)',
                }}>
                  <img src={doc.img} alt={doc.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    onError={e => { e.target.style.display='none'; e.target.parentNode.innerHTML = '<span style="font-size:26px;display:flex;align-items:center;justify-content:center;height:100%">👨‍⚕️</span>'; }}
                  />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <p style={{ fontSize: 15, fontWeight: 700 }}>{doc.name}</p>
                    <span className="badge badge-green" style={{ fontSize: 10, padding: '2px 6px', flexShrink: 0 }}>{doc.tag}</span>
                  </div>
                  <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 1 }}>{doc.spec}</p>
                  <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{doc.exp} experience</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
                <div style={{
                  flex: 1, background: 'var(--bg-main)', borderRadius: 'var(--radius-sm)',
                  padding: '8px 10px',
                }}>
                  <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>Rating</p>
                  <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--amber)' }}>⭐ {doc.rating}</p>
                  <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>{doc.reviews.toLocaleString()} reviews</p>
                </div>
                <div style={{
                  flex: 1, background: 'var(--bg-main)', borderRadius: 'var(--radius-sm)',
                  padding: '8px 10px',
                }}>
                  <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>Consult Fee</p>
                  <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--primary)' }}>₹{doc.fee}</p>
                  <p style={{ fontSize: 10, color: 'var(--green)' }}>{doc.avail}</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn-ghost" style={{ flex: 1, fontSize: 12, minHeight: 38 }}>
                  📹 Video Call
                </button>
                <button
                  className="btn-primary"
                  style={{ flex: 1, fontSize: 12, minHeight: 38 }}
                  onClick={() => setBooking(doc)}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {booking && <BookingModal doctor={booking} onClose={() => setBooking(null)} />}
    </div>
  );
}
