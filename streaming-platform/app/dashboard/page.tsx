'use client';
import React from 'react';
import { motion } from 'framer-motion';
import ImpactDashboard from '../../components/impact/ImpactDashboard';

const watchHistory = [
  { title: 'Solar Power Revolution', duration: '42 min', progress: 68, co2: '0.8 kg' },
  { title: 'Ocean Cleanup Initiative', duration: '28 min', progress: 100, co2: '0.5 kg' },
  { title: 'Forest Guardian Series', duration: '55 min', progress: 22, co2: '1.1 kg' }
];

const savedContent = [
  { title: 'Climate Science Explained', type: 'Documentary', saved: '2 days ago' },
  { title: 'Zero Waste Challenge', type: 'Short', saved: '1 week ago' },
  { title: 'Renewable Energy Debate', type: 'Live', saved: '3 weeks ago' }
];

const subscriptions = [
  { name: 'EcoTips Premium', price: '€5/mo', status: 'Active', color: 'rgba(0,229,186,0.15)', border: 'rgba(0,229,186,0.3)' },
  { name: 'Climate Circle', price: '€12/mo', status: 'Active', color: 'rgba(0,128,255,0.12)', border: 'rgba(0,128,255,0.25)' },
  { name: 'Green Tech Weekly', price: '€3/mo', status: 'Paused', color: 'rgba(255,255,255,0.05)', border: 'rgba(255,255,255,0.1)' }
];

function PlayIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function BookmarkIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  );
}

function LeafIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 21c0-8 4-12 8-12s8 4 8 12M12 9c-3-6-6-6-8-4M12 9c3-6 6-6 8-4M12 9v12" />
    </svg>
  );
}

export default function DashboardPage() {
  const glassBg = {
    background: 'linear-gradient(135deg, rgba(15,25,35,0.9), rgba(10,20,30,0.8))',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(0,229,186,0.15)',
    boxShadow: '0 8px 32px rgba(0,0,0,0.4)'
  };

  return (
    <main className="min-h-screen" style={{ background: '#0A0F18' }}>
      {/* Ambient orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute rounded-full" style={{
          width: '500px', height: '500px', top: '-100px', left: '-100px',
          background: 'radial-gradient(circle, rgba(0,229,186,0.05), transparent 70%)',
          filter: 'blur(60px)'
        }} />
        <div className="absolute rounded-full" style={{
          width: '400px', height: '400px', bottom: '-50px', right: '10%',
          background: 'radial-gradient(circle, rgba(0,128,255,0.05), transparent 70%)',
          filter: 'blur(60px)'
        }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-10 space-y-8">
        {/* Page Header */}
        <motion.div
          className="flex items-center gap-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{
            background: 'linear-gradient(135deg, rgba(0,229,186,0.4), rgba(0,128,255,0.3))',
            border: '1px solid rgba(0,229,186,0.3)',
            boxShadow: '0 0 24px rgba(0,229,186,0.15)'
          }}>
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <div>
            <h1 className="text-3xl font-black text-white">My Dashboard</h1>
            <p className="text-sm text-gray-400 mt-0.5">Your personal climate streaming hub</p>
          </div>
        </motion.div>

        {/* Impact Dashboard Component */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <ImpactDashboard />
        </motion.div>

        {/* Three Panel Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Watch History */}
          <motion.div
            className="rounded-3xl p-6 space-y-4"
            style={glassBg}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{
                background: 'rgba(0,229,186,0.15)', border: '1px solid rgba(0,229,186,0.25)'
              }}>
                <span className="text-eco-green"><PlayIcon /></span>
              </div>
              <h2 className="text-lg font-bold text-white">Watch History</h2>
            </div>

            <div className="space-y-3">
              {watchHistory.map((item) => (
                <motion.div
                  key={item.title}
                  className="p-3 rounded-xl cursor-pointer"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                  whileHover={{ backgroundColor: 'rgba(0,229,186,0.05)', borderColor: 'rgba(0,229,186,0.2)' }}
                >
                  <div className="flex justify-between items-start mb-1.5">
                    <span className="text-sm font-semibold text-white line-clamp-1">{item.title}</span>
                    <span className="text-[10px] text-eco-green font-bold ml-2 flex-shrink-0">{item.co2} saved</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${item.progress}%`,
                          background: 'linear-gradient(90deg, rgba(0,229,186,0.8), rgba(0,217,255,0.6))'
                        }}
                      />
                    </div>
                    <span className="text-[10px] text-gray-500">{item.progress}%</span>
                  </div>
                  <div className="text-[10px] text-gray-500 mt-1">{item.duration}</div>
                </motion.div>
              ))}
            </div>

            <button className="w-full py-2 text-xs font-semibold rounded-xl text-eco-green" style={{
              background: 'rgba(0,229,186,0.06)', border: '1px solid rgba(0,229,186,0.15)'
            }}>
              View All History →
            </button>
          </motion.div>

          {/* Saved Content */}
          <motion.div
            className="rounded-3xl p-6 space-y-4"
            style={glassBg}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{
                background: 'rgba(0,128,255,0.15)', border: '1px solid rgba(0,128,255,0.25)'
              }}>
                <span className="text-blue-400"><BookmarkIcon /></span>
              </div>
              <h2 className="text-lg font-bold text-white">Saved Content</h2>
            </div>

            <div className="space-y-3">
              {savedContent.map((item) => (
                <motion.div
                  key={item.title}
                  className="p-3 rounded-xl cursor-pointer"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                  whileHover={{ backgroundColor: 'rgba(0,128,255,0.05)', borderColor: 'rgba(0,128,255,0.2)' }}
                >
                  <div className="text-sm font-semibold text-white mb-1">{item.title}</div>
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] px-2 py-0.5 rounded-full" style={{
                      background: 'rgba(0,128,255,0.12)', color: 'rgb(96,165,250)',
                      border: '1px solid rgba(0,128,255,0.2)'
                    }}>{item.type}</span>
                    <span className="text-[10px] text-gray-500">{item.saved}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <button className="w-full py-2 text-xs font-semibold rounded-xl text-blue-400" style={{
              background: 'rgba(0,128,255,0.06)', border: '1px solid rgba(0,128,255,0.15)'
            }}>
              View All Saved →
            </button>
          </motion.div>

          {/* Subscriptions */}
          <motion.div
            className="rounded-3xl p-6 space-y-4"
            style={glassBg}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{
                background: 'rgba(147,51,234,0.15)', border: '1px solid rgba(147,51,234,0.25)'
              }}>
                <span className="text-purple-400"><StarIcon /></span>
              </div>
              <h2 className="text-lg font-bold text-white">Subscriptions</h2>
            </div>

            <div className="space-y-3">
              {subscriptions.map((sub) => (
                <motion.div
                  key={sub.name}
                  className="p-3 rounded-xl"
                  style={{ background: sub.color, border: `1px solid ${sub.border}` }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-sm font-semibold text-white">{sub.name}</div>
                      <div className="text-[11px] text-gray-400 mt-0.5">{sub.price}</div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{
                      background: sub.status === 'Active' ? 'rgba(0,229,186,0.15)' : 'rgba(255,255,255,0.06)',
                      color: sub.status === 'Active' ? 'rgb(0,229,186)' : 'rgb(156,163,175)',
                      border: `1px solid ${sub.status === 'Active' ? 'rgba(0,229,186,0.3)' : 'rgba(255,255,255,0.1)'}`
                    }}>{sub.status}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <button className="w-full py-2 text-xs font-semibold rounded-xl text-purple-400" style={{
              background: 'rgba(147,51,234,0.06)', border: '1px solid rgba(147,51,234,0.15)'
            }}>
              Manage Plans →
            </button>
          </motion.div>
        </div>

        {/* Carbon Impact Strip */}
        <motion.div
          className="rounded-2xl p-5 flex items-center gap-4"
          style={{
            background: 'linear-gradient(135deg, rgba(0,229,186,0.08), rgba(0,128,255,0.06))',
            border: '1px solid rgba(0,229,186,0.2)'
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
        >
          <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{
            background: 'rgba(0,229,186,0.15)'
          }}>
            <span className="text-eco-green"><LeafIcon /></span>
          </div>
          <div>
            <div className="text-sm font-bold text-white">Your total impact this month</div>
            <div className="text-xs text-gray-400 mt-0.5">You&apos;ve saved <span className="text-eco-green font-bold">12.4 kg CO₂</span> • <span className="text-cyan-neon font-bold">34L water</span> • <span className="text-blue-400 font-bold">2.1 kWh energy</span></div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
