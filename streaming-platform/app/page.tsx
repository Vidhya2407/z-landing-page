'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import ImmersiveHero from '../components/hero/ImmersiveHero';
import PremiumContentCard from '../components/content/PremiumContentCard';
import { contentImages } from '../lib/images/unsplash';

const trendingContent = [
  { title: 'Eco Beats Radio', subtitle: '24/7 Carbon-Free Music', href: '/music', type: 'music' as const },
  { title: 'Climate Action Documentary', subtitle: 'Featured Series', href: '/movies', type: 'video' as const },
  { title: 'Green Tips Daily', subtitle: '2.5M views', href: '/shorts', type: 'shorts' as const },
  { title: 'Live Sports: Eco Championship', subtitle: '125K watching', href: '/sports', type: 'live' as const },
  { title: 'Pro Gamer Summit', subtitle: 'Tournament Finals', href: '/gaming', type: 'gaming' as const },
  { title: 'Sustainability Tech Talk', subtitle: 'Live Webinar', href: '/live', type: 'video' as const }
];

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 20v-8m0 0c-2-2-4-4-4-6a4 4 0 018 0c0 2-2 4-4 6z" />
      </svg>
    ),
    title: 'Zero Carbon Streaming',
    description: 'Every stream is powered by 100% renewable energy with real-time CO₂ tracking per viewer.',
    color: 'rgba(0, 229, 186, 0.08)',
    border: 'rgba(0, 229, 186, 0.18)',
    textColor: 'rgb(0, 229, 186)',
    glow: 'rgba(0, 229, 186, 0.12)'
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
    title: 'AI-Powered Curation',
    description: 'Machine learning selects the most energy-efficient stream route for every viewer globally.',
    color: 'rgba(0, 128, 255, 0.08)',
    border: 'rgba(0, 128, 255, 0.18)',
    textColor: 'rgb(96, 165, 250)',
    glow: 'rgba(0, 128, 255, 0.12)'
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3" />
      </svg>
    ),
    title: 'Global Impact Network',
    description: 'Join 2.4M streamers collectively saving 1,200 tonnes of CO₂ every single month.',
    color: 'rgba(147, 51, 234, 0.08)',
    border: 'rgba(147, 51, 234, 0.18)',
    textColor: 'rgb(196, 132, 252)',
    glow: 'rgba(147, 51, 234, 0.12)'
  }
];

const liveStats = [
  { value: '2.4M', label: 'Active Streamers', color: 'rgb(0, 229, 186)' },
  { value: '1,284 kg', label: 'CO₂ Saved Today', color: 'rgb(0, 217, 255)' },
  { value: '98%', label: 'Renewable Energy', color: 'rgb(96, 165, 250)' },
  { value: '156', label: 'Trees Saved', color: 'rgb(196, 132, 252)' }
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden" style={{ background: '#0A0F18' }}>
      <ImmersiveHero />

      {/* Live Stats Strip */}
      <div className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, rgba(0, 229, 186, 0.06), rgba(0, 217, 255, 0.04), rgba(0, 128, 255, 0.06))',
            borderTop: '1px solid rgba(0, 229, 186, 0.1)',
            borderBottom: '1px solid rgba(0, 229, 186, 0.1)'
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {liveStats.map((stat, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-3"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: stat.color, boxShadow: `0 0 8px ${stat.color}` }}
                />
                <div>
                  <div className="text-sm font-black" style={{ color: stat.color }}>{stat.value}</div>
                  <div className="text-[11px] text-gray-500 font-medium">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="relative py-24 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 50% 0%, rgba(0, 229, 186, 0.05), transparent 60%)'
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span
              className="text-[11px] font-bold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full inline-block mb-4"
              style={{
                background: 'rgba(0, 229, 186, 0.08)',
                border: '1px solid rgba(0, 229, 186, 0.2)',
                color: 'rgb(0, 229, 186)'
              }}
            >
              Why ZSTREAM
            </span>
            <h2 className="text-4xl font-black text-white tracking-tight">
              Built for the{' '}
              <span className="bg-gradient-to-r from-eco-green-bright to-cyan-neon bg-clip-text text-transparent">
                Planet&apos;s Future
              </span>
            </h2>
            <p className="text-gray-400 mt-3 max-w-md mx-auto text-sm leading-relaxed">
              Every design decision, every infrastructure choice — made with climate impact at the center.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="rounded-2xl p-6 group relative overflow-hidden"
                style={{
                  background: feature.color,
                  border: `1px solid ${feature.border}`,
                  backdropFilter: 'blur(12px)'
                }}
                whileHover={{ y: -4, scale: 1.01 }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at 30% 30%, ${feature.glow}, transparent 60%)`
                  }}
                />
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 relative"
                  style={{ background: feature.color, color: feature.textColor, border: `1px solid ${feature.border}` }}
                >
                  {feature.icon}
                </div>
                <h3 className="text-white font-bold text-base mb-2 relative">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed relative">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Abstract Cinematic Mid-Section */}
      <section className="relative h-72 overflow-hidden">
        <Image
          src={contentImages.hero[0].url}
          alt="Earth from space"
          fill
          className="object-cover opacity-25"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, #0A0F18, transparent 25%, transparent 75%, #0A0F18)'
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, rgba(10,15,24,0.6), transparent 30%, transparent 70%, rgba(10,15,24,0.6))'
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="text-center px-4"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <motion.p
              className="text-[11px] font-bold uppercase tracking-[0.2em] text-eco-green/60 mb-3"
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              Live Platform Impact
            </motion.p>
            <p className="text-3xl md:text-4xl font-black text-white leading-tight">
              <motion.span
                className="bg-gradient-to-r from-eco-green-bright to-cyan-neon bg-clip-text text-transparent"
                animate={{ opacity: [1, 0.75, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                1,284 kg CO₂
              </motion.span>
              {' '}saved today
            </p>
            <p className="text-gray-400 text-sm mt-2">by 2.4M streamers choosing green entertainment</p>
            <motion.div
              className="mt-4 flex items-center justify-center gap-2"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-eco-green" />
              <span className="text-[11px] text-eco-green/70 font-medium uppercase tracking-wider">Live tracking active</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trending Content */}
      <section className="relative py-20">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="flex items-end justify-between mb-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div>
              <span
                className="text-[11px] font-bold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full inline-block mb-3"
                style={{
                  background: 'rgba(0, 229, 186, 0.08)',
                  border: '1px solid rgba(0, 229, 186, 0.2)',
                  color: 'rgb(0, 229, 186)'
                }}
              >
                Trending Now
              </span>
              <h2 className="text-4xl font-black text-white tracking-tight">
                AI-Curated{' '}
                <span className="bg-gradient-to-r from-eco-green to-cyan-neon bg-clip-text text-transparent">
                  For You
                </span>
              </h2>
            </div>
            <motion.button
              className="text-sm text-gray-400 hover:text-eco-green transition-colors flex items-center gap-1.5"
              whileHover={{ x: 3 }}
            >
              View all
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </motion.button>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5">
            {trendingContent.map((content, i) => (
              <PremiumContentCard key={i} {...content} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Planet Image Banner */}
      <section className="relative py-4 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="relative rounded-3xl overflow-hidden"
            style={{ height: '280px' }}
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Image
              src={contentImages.climate[1].url}
              alt="Climate action"
              fill
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(135deg, rgba(10,15,24,0.95) 0%, rgba(10,15,24,0.6) 40%, rgba(0,229,186,0.1) 100%)'
              }}
            />
            <div
              className="absolute inset-0 flex items-center"
              style={{ padding: '0 3rem' }}
            >
              <motion.div
                className="max-w-lg"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <span
                  className="text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full inline-block mb-4"
                  style={{
                    background: 'rgba(0, 229, 186, 0.15)',
                    border: '1px solid rgba(0, 229, 186, 0.3)',
                    color: 'rgb(0, 229, 186)'
                  }}
                >
                  Our Commitment
                </span>
                <h3 className="text-3xl font-black text-white mb-3 leading-tight">
                  Every Stream,<br />
                  <span className="bg-gradient-to-r from-eco-green-bright to-cyan-neon bg-clip-text text-transparent">
                    Carbon Neutral.
                  </span>
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-5 max-w-sm opacity-80">
                  Our infrastructure runs on 100% renewable energy. We offset every byte streamed with verified carbon credits.
                </p>
                <motion.button
                  className="px-6 py-2.5 rounded-full font-semibold text-sm"
                  style={{
                    background: 'rgba(0, 229, 186, 0.15)',
                    border: '1px solid rgba(0, 229, 186, 0.35)',
                    color: 'rgb(0, 229, 186)'
                  }}
                  whileHover={{ scale: 1.04, backgroundColor: 'rgba(0, 229, 186, 0.22)' }}
                  whileTap={{ scale: 0.97 }}
                >
                  Learn More
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at 50% 100%, rgba(0, 229, 186, 0.07) 0%, transparent 60%)'
            }}
          />
        </div>
        <motion.div
          className="relative z-10 max-w-2xl mx-auto text-center px-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span
            className="text-[11px] font-bold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full inline-block mb-6"
            style={{
              background: 'rgba(0, 229, 186, 0.08)',
              border: '1px solid rgba(0, 229, 186, 0.2)',
              color: 'rgb(0, 229, 186)'
            }}
          >
            Get Started Free
          </span>
          <h2 className="text-4xl font-black text-white mb-4 leading-tight">
            Stream everything.{' '}
            <span className="bg-gradient-to-r from-eco-green-bright to-eco-green bg-clip-text text-transparent">
              Emit nothing.
            </span>
          </h2>
          <p className="text-gray-400 mb-8 text-sm leading-relaxed">
            Join the movement. Your entertainment shapes the planet&apos;s future.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <motion.button
              className="px-8 py-3.5 rounded-full font-semibold text-sm"
              style={{
                background: 'rgba(0, 229, 186, 0.9)',
                color: '#0A0F18',
                boxShadow: '0 0 32px rgba(0, 229, 186, 0.2)'
              }}
              whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(0, 229, 186, 0.3)' }}
              whileTap={{ scale: 0.97 }}
            >
              Get Started — It&apos;s Free
            </motion.button>
            <motion.button
              className="px-8 py-3.5 rounded-full font-semibold text-sm text-gray-300"
              style={{
                border: '1px solid rgba(255, 255, 255, 0.15)'
              }}
              whileHover={{ scale: 1.04, borderColor: 'rgba(0, 229, 186, 0.4)', color: 'rgb(0, 229, 186)' }}
              whileTap={{ scale: 0.97 }}
            >
              View Pricing
            </motion.button>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
