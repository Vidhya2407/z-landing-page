'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { contentImages } from '../../lib/images/unsplash';

interface CreatorImpactPanelProps {
  creator: string;
  verified: boolean;
  views: string;
  appreciations: number;
  shares: number;
  recycles: number;
  co2SavedTotal: number;
  waterSavedTotal: number;
  energySavedTotal: number;
}

interface MerchItem {
  id: number;
  name: string;
  price: string;
  imageUrl: string;
}

function EyeIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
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

function SproutIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 20v-8m0 0c-2-2-4-4-4-6a4 4 0 018 0c0 2-2 4-4 6z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 12c2-2 4-4 6-4a3 3 0 010 6c-2 0-4-1-6-2z" />
    </svg>
  );
}

function RecycleIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 6l-3 3m0 0l3 3M4 9h6m10 6l3-3m0 0l-3-3m3 3h-6M9 4l3 3m0 0l3-3m-3 3v6m0 8l-3-3m0 0l-3 3m3-3v-6" />
    </svg>
  );
}

function EarthIcon({ className }: { className?: string }) {
  return (
    <svg className={className ?? 'w-4 h-4'} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12c0-2 2-4 5-4s5 2 7 2 3-1 5-1" />
      <path d="M12 3c2 0 4 2 4 5s-2 5-2 7-1 3-1 5" />
    </svg>
  );
}

function WaterIcon({ className }: { className?: string }) {
  return (
    <svg className={className ?? 'w-4 h-4'} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
    </svg>
  );
}

function EnergyIcon({ className }: { className?: string }) {
  return (
    <svg className={className ?? 'w-4 h-4'} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );
}

function ShopIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  );
}

function VerifiedIcon() {
  return (
    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function CreatorImpactPanel({
  creator,
  verified,
  views,
  appreciations,
  shares,
  recycles,
  co2SavedTotal,
  waterSavedTotal,
  energySavedTotal
}: CreatorImpactPanelProps) {

  const formatCount = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const merchItems: MerchItem[] = [
    { id: 1, name: 'Eco Hoodie', price: '€49', imageUrl: contentImages.merchandise[0].url },
    { id: 2, name: 'Bamboo Bottle', price: '€19', imageUrl: contentImages.merchandise[1].url },
    { id: 3, name: 'Plantable T-Shirt', price: '€29', imageUrl: contentImages.merchandise[2].url }
  ];

  const creatorAvatar = contentImages.creators[0];

  const glassBg = {
    background: 'linear-gradient(135deg, rgba(15, 25, 35, 0.85), rgba(10, 20, 30, 0.75))',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(0, 229, 186, 0.2)',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(0, 229, 186, 0.1)'
  };

  const glassHover = {
    boxShadow: '0 12px 48px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(0, 229, 186, 0.2)'
  };

  return (
    <>
      {/* SECTION A: Creator Profile + Subscription */}
      <motion.div
        className="rounded-[20px] p-5 relative overflow-hidden"
        style={glassBg}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        whileHover={glassHover}
      >
        <div className="absolute inset-0 opacity-50" style={{
          background: 'radial-gradient(circle at top right, rgba(0, 229, 186, 0.08), transparent 60%)'
        }} />

        {/* Avatar + Creator Name */}
        <div className="flex items-center gap-3 mb-4 relative">
          <motion.div
            className="w-14 h-14 rounded-full flex-shrink-0 overflow-hidden relative ring-2 ring-eco-green/40"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <Image
              src={creatorAvatar.url}
              alt={`${creator} avatar`}
              width={56}
              height={56}
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="flex-1">
            <div className="flex items-center gap-1.5">
              <span className="text-white font-bold text-base">{creator}</span>
              {verified && (
                <motion.div
                  className="text-eco-green"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <VerifiedIcon />
                </motion.div>
              )}
            </div>
            <div className="text-xs font-medium" style={{
              background: 'linear-gradient(90deg, rgba(0, 229, 186, 0.8), rgba(0, 217, 255, 0.6))',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Climate Creator</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5 relative">
          <motion.button
            className="w-full py-2.5 rounded-full font-bold text-sm relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(0, 229, 186, 0.2), rgba(0, 201, 167, 0.15))',
              border: '1px solid rgba(0, 229, 186, 0.4)',
              color: 'rgb(0, 229, 186)'
            }}
            whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(0, 229, 186, 0.3)' }}
            whileTap={{ scale: 0.98 }}
          >
            Follow
          </motion.button>

          <motion.button
            className="w-full py-2.5 rounded-full font-bold text-sm"
            style={{
              background: 'linear-gradient(135deg, rgba(0, 229, 186, 1), rgba(0, 201, 167, 0.9))',
              border: '1px solid rgba(0, 229, 186, 0.5)',
              color: 'rgba(10, 15, 24, 1)',
              boxShadow: '0 4px 20px rgba(0, 229, 186, 0.3)'
            }}
            whileHover={{ scale: 1.02, boxShadow: '0 6px 30px rgba(0, 229, 186, 0.5)' }}
            whileTap={{ scale: 0.98 }}
          >
            Subscribe €5/month
          </motion.button>

          <motion.button
            className="w-full py-2.5 rounded-full font-semibold text-sm"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              color: 'rgba(255, 255, 255, 0.9)'
            }}
            whileHover={{
              scale: 1.02,
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              borderColor: 'rgba(0, 229, 186, 0.4)'
            }}
            whileTap={{ scale: 0.98 }}
          >
            Join Climate Circle
          </motion.button>
        </div>
      </motion.div>

      {/* SECTION B: Creator Impact Dashboard */}
      <motion.div
        className="rounded-[20px] p-5 space-y-4 relative overflow-hidden"
        style={glassBg}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        whileHover={glassHover}
      >
        <div className="absolute inset-0 opacity-40" style={{
          background: 'radial-gradient(circle at bottom left, rgba(0, 217, 255, 0.08), transparent 70%)'
        }} />

        <div className="text-center pb-3 border-b border-white/5 relative">
          <h3 className="text-sm font-bold text-white/90">Creator Impact</h3>
          <div className="text-[10px] font-semibold uppercase tracking-wider mt-1" style={{
            background: 'linear-gradient(90deg, rgba(0, 229, 186, 0.7), rgba(0, 217, 255, 0.5))',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Total Community Contribution
          </div>
        </div>

        {/* Engagement Grid - 2x2 */}
        <div className="grid grid-cols-2 gap-3 relative">
          {[
            { icon: <EyeIcon />, value: views, label: 'Views', color: 'text-gray-300', bg: 'rgba(255,255,255,0.03)' },
            { icon: <LeafIcon />, value: formatCount(appreciations), label: 'Appreciations', color: 'text-eco-green-bright', bg: 'rgba(0,229,186,0.05)' },
            { icon: <SproutIcon />, value: formatCount(shares), label: 'Shares', color: 'text-eco-green', bg: 'rgba(0,229,186,0.05)' },
            { icon: <RecycleIcon />, value: formatCount(recycles), label: 'Recycles', color: 'text-eco-green', bg: 'rgba(0,229,186,0.05)' }
          ].map((stat) => (
            <motion.div
              key={stat.label}
              className={`text-center p-3 rounded-xl ${stat.color}`}
              style={{ background: stat.bg }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.18 }}
            >
              <div className="flex justify-center mb-1">{stat.icon}</div>
              <div className="text-sm font-bold">{stat.value}</div>
              <div className="text-[9px] text-gray-400 uppercase tracking-wide mt-0.5">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Environmental Impact */}
        <div className="space-y-2.5 pt-3 border-t border-white/5 relative">
          <div className="text-[10px] font-bold uppercase tracking-wider text-center mb-2" style={{
            background: 'linear-gradient(90deg, rgba(0, 229, 186, 0.7), rgba(0, 217, 255, 0.5), rgba(0, 128, 255, 0.6))',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Environmental Savings
          </div>

          {[
            {
              icon: <EarthIcon className="w-4 h-4 text-eco-green-bright" />,
              value: `${co2SavedTotal} kg`,
              label: 'CO₂ Saved',
              bg: 'rgba(0,229,186,0.05)',
              hoverBg: 'rgba(0,229,186,0.08)',
              iconBg: 'rgba(0,229,186,0.15)',
              textColor: 'text-eco-green-bright'
            },
            {
              icon: <WaterIcon className="w-4 h-4 text-cyan-neon" />,
              value: `${waterSavedTotal}L`,
              label: 'Water Saved',
              bg: 'rgba(0,217,255,0.05)',
              hoverBg: 'rgba(0,217,255,0.08)',
              iconBg: 'rgba(0,217,255,0.15)',
              textColor: 'text-cyan-neon'
            },
            {
              icon: <EnergyIcon className="w-4 h-4 text-electric-blue" />,
              value: `${energySavedTotal} kWh`,
              label: 'Energy Saved',
              bg: 'rgba(0,128,255,0.05)',
              hoverBg: 'rgba(0,128,255,0.08)',
              iconBg: 'rgba(0,128,255,0.15)',
              textColor: 'text-electric-blue'
            }
          ].map((row) => (
            <motion.div
              key={row.label}
              className="flex items-center gap-2.5 p-2 rounded-xl"
              style={{ background: row.bg }}
              whileHover={{ backgroundColor: row.hoverBg }}
            >
              <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: row.iconBg }}>
                {row.icon}
              </div>
              <div className="flex-1">
                <div className={`text-sm font-black ${row.textColor}`}>{row.value}</div>
                <div className="text-[8px] text-gray-400 uppercase tracking-wide">{row.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* SECTION C: Creator Merchandise Shop */}
      <motion.div
        className="rounded-[20px] p-5 space-y-4 relative overflow-hidden"
        style={glassBg}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        whileHover={glassHover}
      >
        <div className="absolute inset-0 opacity-40" style={{
          background: 'radial-gradient(circle at top left, rgba(0, 128, 255, 0.08), transparent 70%)'
        }} />

        <div className="flex items-center justify-between pb-3 border-b border-white/5 relative">
          <div>
            <h3 className="text-sm font-bold text-white/90">Creator Shop</h3>
            <div className="text-[10px] font-medium mt-0.5" style={{
              background: 'linear-gradient(90deg, rgba(0, 229, 186, 0.6), rgba(0, 128, 255, 0.5))',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Sustainable merch</div>
          </div>
          <span className="text-eco-green"><ShopIcon /></span>
        </div>

        <div className="space-y-2.5 relative">
          {merchItems.map((item, index) => (
            <motion.div
              key={item.id}
              className="flex items-center gap-3 p-3 rounded-[14px] cursor-pointer relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))',
                border: '1px solid rgba(255,255,255,0.08)'
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{
                scale: 1.02,
                borderColor: 'rgba(0,229,186,0.3)',
                boxShadow: '0 4px 16px rgba(0,229,186,0.15)'
              }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-12 h-12 rounded-xl flex-shrink-0 overflow-hidden relative ring-1 ring-eco-green/20">
                <Image src={item.imageUrl} alt={item.name} width={48} height={48} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-white truncate">{item.name}</div>
                <div className="text-xs font-medium" style={{
                  background: 'linear-gradient(90deg, rgba(0,229,186,0.6), rgba(0,217,255,0.5))',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>Eco-friendly</div>
              </div>
              <div className="text-sm font-black text-eco-green-bright">{item.price}</div>
            </motion.div>
          ))}
        </div>

        <motion.button
          className="w-full py-2.5 rounded-full text-sm font-bold"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))',
            border: '1px solid rgba(255,255,255,0.12)',
            color: 'rgba(255,255,255,0.8)'
          }}
          whileHover={{
            borderColor: 'rgba(0,229,186,0.4)',
            color: 'rgb(0,229,186)',
            boxShadow: '0 4px 16px rgba(0,229,186,0.2)'
          }}
          whileTap={{ scale: 0.98 }}
        >
          View All Products →
        </motion.button>
      </motion.div>
    </>
  );
}
