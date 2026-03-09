import { useState, useEffect } from 'react';

const CATEGORIES = ['All', 'Vitamins', 'Pain Relief', 'Diabetes', 'Heart Care', 'Cold & Flu', 'Skin Care', 'Mental Wellness'];

const PRODUCTS = [
  { id: 1, name: 'Vitamin D3 2000 IU', brand: 'HealthKart', cat: 'Vitamins', price: 349, spt: 116, unit: '60 tabs', tag: 'Best Seller', stock: 'In Stock', icon: '🌞', color: '#FFB300' },
  { id: 2, name: 'Omega-3 Fish Oil', brand: 'MuscleBlaze', cat: 'Vitamins', price: 599, spt: 200, unit: '90 softgels', tag: 'Top Rated', stock: 'In Stock', icon: '🐟', color: '#38BDF8' },
  { id: 3, name: 'Multivitamin Daily', brand: 'Centrum', cat: 'Vitamins', price: 799, spt: 266, unit: '30 tabs', tag: null, stock: 'In Stock', icon: '💊', color: '#00C853' },
  { id: 4, name: 'Crocin Advance 500mg', brand: 'GSK', cat: 'Pain Relief', price: 48, spt: 16, unit: '10 tabs', tag: 'Popular', stock: 'In Stock', icon: '🩹', color: '#FF4D6D' },
  { id: 5, name: 'Volini Spray 65g', brand: 'Pfizer', cat: 'Pain Relief', price: 245, spt: 82, unit: '65g', tag: null, stock: 'In Stock', icon: '💨', color: '#FF4D6D' },
  { id: 6, name: 'Moov Pain Relief Gel', brand: 'Reckitt', cat: 'Pain Relief', price: 130, spt: 43, unit: '50g', tag: null, stock: 'Low Stock', icon: '🩹', color: '#FF4D6D' },
  { id: 7, name: 'Metformin 500mg', brand: 'Sun Pharma', cat: 'Diabetes', price: 45, spt: 15, unit: '30 tabs', tag: 'Rx Required', stock: 'In Stock', icon: '🩺', color: '#a78bfa' },
  { id: 8, name: 'Glucon-D Orange', brand: 'Heinz', cat: 'Diabetes', price: 140, spt: 47, unit: '100g', tag: null, stock: 'In Stock', icon: '🍊', color: '#FFB300' },
  { id: 9, name: 'Ecosprin 75mg', brand: 'USV', cat: 'Heart Care', price: 52, spt: 17, unit: '14 tabs', tag: 'Rx Required', stock: 'In Stock', icon: '❤️', color: '#E10600' },
  { id: 10, name: 'Telmikind H 40mg', brand: 'Mankind', cat: 'Heart Care', price: 120, spt: 40, unit: '10 tabs', tag: 'Rx Required', stock: 'In Stock', icon: '💓', color: '#E10600' },
  { id: 11, name: 'Strepsils Orange', brand: 'Reckitt', cat: 'Cold & Flu', price: 90, spt: 30, unit: '16 lozenges', tag: 'Popular', stock: 'In Stock', icon: '🍬', color: '#FFB300' },
  { id: 12, name: 'Vicks VapoRub', brand: 'P&G', cat: 'Cold & Flu', price: 99, spt: 33, unit: '50ml', tag: null, stock: 'In Stock', icon: '🫁', color: '#38BDF8' },
  { id: 13, name: 'Cetaphil Moisturizer', brand: 'Galderma', cat: 'Skin Care', price: 499, spt: 166, unit: '250ml', tag: 'Derma Approved', stock: 'In Stock', icon: '✨', color: '#a78bfa' },
  { id: 14, name: 'Ashwagandha KSM-66', brand: 'Himalaya', cat: 'Mental Wellness', price: 299, spt: 100, unit: '60 tabs', tag: 'Ayurvedic', stock: 'In Stock', icon: '🧘', color: '#a78bfa' },
];

const QUICK_REORDER = [
  { name: 'Vitamin D3', brand: 'HealthKart', days: '3 days left', icon: '🌞' },
  { name: 'Metformin', brand: 'Sun Pharma', days: '7 days left', icon: '🩺' },
  { name: 'Ecosprin', brand: 'USV', days: '12 days left', icon: '❤️' },
];

function CartBadge({ count }) {
  if (!count) return null;
  return (
    <span style={{
      position: 'absolute', top: -5, right: -5,
      width: 18, height: 18, borderRadius: '50%',
      background: 'var(--primary)', color: 'white',
      fontSize: 10, fontWeight: 800,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>{count}</span>
  );
}

function ProductCard({ product, cart, onAdd, onRemove }) {
  const qty = cart[product.id] || 0;
  const isLow = product.stock === 'Low Stock';

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid var(--border)',
      borderRadius: 16, padding: 14,
      display: 'flex', flexDirection: 'column', gap: 10,
      transition: 'border-color 0.2s ease',
    }}
    onMouseEnter={e => e.currentTarget.style.borderColor = `${product.color}44`}
    onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{
          width: 48, height: 48, borderRadius: 12,
          background: `${product.color}15`,
          border: `1px solid ${product.color}30`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 22,
        }}>{product.icon}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end' }}>
          {product.tag && (
            <span style={{
              fontSize: 9, fontWeight: 700,
              background: product.tag === 'Rx Required' ? 'rgba(255,179,0,0.15)' : 'rgba(0,200,83,0.12)',
              color: product.tag === 'Rx Required' ? 'var(--amber)' : 'var(--green)',
              border: `1px solid ${product.tag === 'Rx Required' ? 'rgba(255,179,0,0.3)' : 'rgba(0,200,83,0.25)'}`,
              borderRadius: 5, padding: '2px 6px',
            }}>{product.tag}</span>
          )}
          <span style={{
            fontSize: 9, color: isLow ? 'var(--amber)' : 'var(--text-muted)',
            fontWeight: isLow ? 600 : 400,
          }}>{product.stock}</span>
        </div>
      </div>

      <div>
        <p style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.3, marginBottom: 2 }}>{product.name}</p>
        <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>{product.brand} · {product.unit}</p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <p style={{ fontSize: 16, fontWeight: 900, color: 'white' }}>₹{product.price}</p>
          <p style={{ fontSize: 10, color: 'var(--primary)', fontWeight: 600 }}>or {product.spt} SPT</p>
        </div>
        {qty === 0 ? (
          <button onClick={() => onAdd(product.id)} style={{
            background: 'var(--primary-gradient)', border: 'none', borderRadius: 10,
            color: 'white', fontSize: 12, fontWeight: 700, padding: '8px 16px',
            cursor: 'pointer', transition: 'opacity 0.2s ease',
          }}>+ Add</button>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button onClick={() => onRemove(product.id)} style={{
              width: 30, height: 30, borderRadius: 8,
              background: 'rgba(225,6,0,0.15)', border: '1px solid rgba(225,6,0,0.3)',
              color: 'var(--primary)', fontSize: 16, fontWeight: 700,
              cursor: 'pointer',
            }}>−</button>
            <span style={{ fontSize: 14, fontWeight: 800, minWidth: 16, textAlign: 'center' }}>{qty}</span>
            <button onClick={() => onAdd(product.id)} style={{
              width: 30, height: 30, borderRadius: 8,
              background: 'var(--primary-gradient)', border: 'none',
              color: 'white', fontSize: 16, fontWeight: 700,
              cursor: 'pointer',
            }}>+</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function PharmacyScreen() {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState({});
  const [showCart, setShowCart] = useState(false);
  const [payMode, setPayMode] = useState('inr');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const filtered = PRODUCTS.filter(p => {
    const matchCat = category === 'All' || p.cat === category;
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = Object.entries(cart).reduce((total, [id, qty]) => {
    const p = PRODUCTS.find(p => p.id === Number(id));
    return total + (p ? p.price * qty : 0);
  }, 0);
  const cartSPT = Object.entries(cart).reduce((total, [id, qty]) => {
    const p = PRODUCTS.find(p => p.id === Number(id));
    return total + (p ? p.spt * qty : 0);
  }, 0);

  const addItem = (id) => setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const removeItem = (id) => setCart(c => {
    const n = { ...c };
    if (n[id] <= 1) delete n[id]; else n[id]--;
    return n;
  });

  const placeOrder = () => {
    setOrderPlaced(true);
    setCart({});
    setShowCart(false);
    setTimeout(() => setOrderPlaced(false), 3000);
  };

  return (
    <div style={{ padding: '16px 16px calc(var(--nav-height) + 24px)', maxWidth: 1100, margin: '0 auto' }}>

      {orderPlaced && (
        <div style={{
          position: 'fixed', top: 80, left: '50%', transform: 'translateX(-50%)',
          zIndex: 600, background: 'rgba(0,200,83,0.95)',
          borderRadius: 14, padding: '14px 24px', textAlign: 'center',
          animation: 'slide-up 0.3s ease',
          boxShadow: '0 8px 32px rgba(0,200,83,0.4)',
        }}>
          <p style={{ fontSize: 14, fontWeight: 800, color: 'white' }}>🎉 Order Placed Successfully!</p>
          <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.8)', marginTop: 2 }}>Delivery in 2-4 hours · SPT rewards applied</p>
        </div>
      )}

      {showCart && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 500,
          background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'flex-end',
        }} onClick={() => setShowCart(false)}>
          <div style={{
            width: '100%', maxWidth: 540, margin: '0 auto',
            background: 'var(--bg-surface)', borderRadius: '24px 24px 0 0',
            padding: '20px 20px 32px', border: '1px solid var(--border)',
            animation: 'slide-up 0.3s ease', maxHeight: '80dvh', overflowY: 'auto',
          }} onClick={e => e.stopPropagation()}>
            <div style={{ width: 40, height: 4, background: 'var(--border)', borderRadius: 4, margin: '0 auto 16px' }}/>
            <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 16 }}>🛒 Cart ({cartCount} items)</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
              {Object.entries(cart).map(([id, qty]) => {
                const p = PRODUCTS.find(p => p.id === Number(id));
                if (!p) return null;
                return (
                  <div key={id} style={{
                    display: 'flex', gap: 10, alignItems: 'center',
                    padding: '10px 12px', background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--border)', borderRadius: 12,
                  }}>
                    <span style={{ fontSize: 20 }}>{p.icon}</span>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 12, fontWeight: 700 }}>{p.name}</p>
                      <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>{p.unit} × {qty}</p>
                    </div>
                    <p style={{ fontSize: 14, fontWeight: 800, color: 'var(--primary)' }}>
                      ₹{(p.price * qty).toLocaleString('en-IN')}
                    </p>
                  </div>
                );
              })}
            </div>

            <div style={{
              background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
              borderRadius: 14, padding: 14, marginBottom: 16,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Subtotal</span>
                <span style={{ fontSize: 12, fontWeight: 600 }}>₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Delivery</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--green)' }}>FREE</span>
              </div>
              <div style={{ height: 1, background: 'var(--border)', margin: '8px 0' }}/>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 14, fontWeight: 800 }}>Total</span>
                <span style={{ fontSize: 16, fontWeight: 900, color: 'var(--primary)' }}>₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              {[
                { id: 'inr', label: '💳 Pay ₹' + cartTotal.toLocaleString('en-IN') },
                { id: 'spt', label: '🪙 Pay ' + cartSPT + ' SPT' },
              ].map(m => (
                <button key={m.id} onClick={() => setPayMode(m.id)} style={{
                  flex: 1, padding: '10px', borderRadius: 10,
                  background: payMode === m.id ? 'var(--primary-gradient)' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${payMode === m.id ? 'transparent' : 'var(--border)'}`,
                  color: payMode === m.id ? 'white' : 'var(--text-secondary)',
                  fontSize: 12, fontWeight: 600, cursor: 'pointer',
                }}>{m.label}</button>
              ))}
            </div>

            <button onClick={placeOrder} style={{
              width: '100%', padding: '14px', borderRadius: 14,
              background: 'var(--primary-gradient)', border: 'none',
              color: 'white', fontSize: 14, fontWeight: 800, cursor: 'pointer',
            }}>🚀 Place Order</button>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 800, marginBottom: 2 }}>💊 SwasthPe Pharmacy</h1>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>2-4 hr delivery · Pay with SPT tokens · Genuine medicines</p>
        </div>
        <button onClick={() => setShowCart(true)} style={{
          position: 'relative', background: 'var(--bg-card)',
          border: '1px solid var(--border)', borderRadius: 12,
          padding: '10px 16px', cursor: 'pointer', color: 'white',
          fontSize: 13, fontWeight: 600,
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          🛒 Cart
          <CartBadge count={cartCount} />
        </button>
      </div>

      <div style={{
        background: 'linear-gradient(135deg, rgba(0,200,83,0.1) 0%, rgba(21,21,21,0.97) 100%)',
        border: '1px solid rgba(0,200,83,0.2)',
        borderRadius: 16, padding: '12px 16px', marginBottom: 16,
        display: 'flex', gap: 10, alignItems: 'center',
      }}>
        <span style={{ fontSize: 24 }}>🏷️</span>
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--green)' }}>Pay with SPT Tokens — Earn 5% extra back</p>
          <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>Use your SwasthCoin balance to pay for medicines and earn bonus tokens</p>
        </div>
        <span style={{ fontSize: 20, fontWeight: 900, color: 'var(--green)' }}>5%</span>
      </div>

      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
        borderRadius: 14, padding: '10px 14px', marginBottom: 14,
      }}>
        <span style={{ fontSize: 16, color: 'var(--text-muted)' }}>🔍</span>
        <input
          value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search medicines, vitamins, brands..."
          style={{
            flex: 1, background: 'none', border: 'none', outline: 'none',
            color: 'white', fontSize: 13,
          }}
        />
        {search && (
          <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 16 }}>×</button>
        )}
      </div>

      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', scrollbarWidth: 'none', marginBottom: 16, paddingBottom: 2 }}>
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setCategory(c)} style={{
            flexShrink: 0, padding: '7px 14px', borderRadius: 'var(--radius-full)',
            background: category === c ? 'var(--primary-gradient)' : 'var(--bg-card)',
            border: `1px solid ${category === c ? 'transparent' : 'var(--border)'}`,
            color: category === c ? 'white' : 'var(--text-secondary)',
            fontSize: 12, fontWeight: 600, cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}>{c}</button>
        ))}
      </div>

      {QUICK_REORDER.length > 0 && !search && category === 'All' && (
        <div style={{ marginBottom: 18 }}>
          <p style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>🔄 Quick Reorder</p>
          <div style={{ display: 'flex', gap: 10, overflowX: 'auto', scrollbarWidth: 'none' }}>
            {QUICK_REORDER.map((r, i) => (
              <div key={i} style={{
                flexShrink: 0, background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--border)', borderRadius: 14,
                padding: '10px 14px', display: 'flex', gap: 10, alignItems: 'center',
                minWidth: 180,
              }}>
                <span style={{ fontSize: 20 }}>{r.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 12, fontWeight: 700 }}>{r.name}</p>
                  <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>{r.brand}</p>
                  <p style={{ fontSize: 9, color: 'var(--amber)', fontWeight: 600 }}>{r.days}</p>
                </div>
                <button style={{
                  background: 'var(--primary-gradient)', border: 'none', borderRadius: 8,
                  color: 'white', fontSize: 11, fontWeight: 700, padding: '5px 10px',
                  cursor: 'pointer',
                }}>Reorder</button>
              </div>
            ))}
          </div>
        </div>
      )}

      <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10 }}>
        Showing {filtered.length} {category !== 'All' ? category : ''} product{filtered.length !== 1 ? 's' : ''}
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: 12,
      }}>
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} cart={cart} onAdd={addItem} onRemove={removeItem} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
          <p style={{ fontSize: 32, marginBottom: 10 }}>💊</p>
          <p style={{ fontSize: 14, fontWeight: 600 }}>No medicines found</p>
          <p style={{ fontSize: 12, marginTop: 4 }}>Try a different search or category</p>
        </div>
      )}
    </div>
  );
}
