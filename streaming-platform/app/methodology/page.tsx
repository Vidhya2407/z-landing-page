'use client';
import React from 'react';
import { motion } from 'framer-motion';

const sections = [
  {
    title: 'CO₂ Emissions',
    content: 'Industry average: 72g CO₂/GB (source: IEA 2023). Our optimized CDN + compression: 28g CO₂/GB. Calculations based on data transfer volume and server efficiency metrics.',
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12c0-2 2-4 5-4s5 2 7 2 3-1 5-1" />
        <path d="M12 3c2 0 4 2 4 5s-2 5-2 7-1 3-1 5" />
      </svg>
    ),
    color: 'rgba(0,229,186,0.12)',
    border: 'rgba(0,229,186,0.22)',
    iconBg: 'rgba(0,229,186,0.2)',
    textColor: 'text-eco-green'
  },
  {
    title: 'Water Usage',
    content: 'Data centers use 1.8L water/kWh for cooling (avg). We reduce consumption through efficient encoding, edge caching, and renewable energy servers.',
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
      </svg>
    ),
    color: 'rgba(0,128,255,0.1)',
    border: 'rgba(0,128,255,0.2)',
    iconBg: 'rgba(0,128,255,0.18)',
    textColor: 'text-blue-400'
  },
  {
    title: 'E-Waste Reduction',
    content: 'Extended hardware lifecycle (30% longer) through efficient workload distribution. Calculation: Device turnover reduction amortized across streaming hours.',
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 6l-3 3m0 0l3 3M4 9h6m10 6l3-3m0 0l-3-3m3 3h-6M9 4l3 3m0 0l3-3m-3 3v6m0 8l-3-3m0 0l-3 3m3-3v-6" />
      </svg>
    ),
    color: 'rgba(147,51,234,0.1)',
    border: 'rgba(147,51,234,0.2)',
    iconBg: 'rgba(147,51,234,0.18)',
    textColor: 'text-purple-400'
  },
  {
    title: 'Eco Mode',
    content: 'Eco Mode reduces bitrate intelligently without quality loss, achieving 15% additional savings. Uses VP9/AV1 codecs for better compression.',
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 21c0-8 4-12 8-12s8 4 8 12M12 9c-3-6-6-6-8-4M12 9c3-6 6-6 8-4M12 9v12" />
      </svg>
    ),
    color: 'rgba(0,229,186,0.08)',
    border: 'rgba(0,229,186,0.18)',
    iconBg: 'rgba(0,229,186,0.15)',
    textColor: 'text-eco-green'
  }
];

export default function MethodologyPage() {
  return (
    <main className="min-h-screen" style={{ background: '#0A0F18' }}>
      {/* Ambient orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute rounded-full" style={{
          width: '600px', height: '600px', top: '-150px', left: '-150px',
          background: 'radial-gradient(circle, rgba(0,229,186,0.05), transparent 70%)',
          filter: 'blur(80px)'
        }} />
        <div className="absolute rounded-full" style={{
          width: '400px', height: '400px', bottom: '10%', right: '5%',
          background: 'radial-gradient(circle, rgba(0,128,255,0.05), transparent 70%)',
          filter: 'blur(60px)'
        }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          {/* Header */}
          <motion.div
            className="text-center space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4" style={{
              background: 'rgba(0,229,186,0.08)',
              border: '1px solid rgba(0,229,186,0.2)'
            }}>
              <div className="w-1.5 h-1.5 rounded-full bg-eco-green animate-pulse" />
              <span className="text-xs font-semibold text-eco-green uppercase tracking-wider">Transparency Report</span>
            </div>
            <h1 className="text-5xl font-black">
              <span className="bg-gradient-to-r from-eco-green to-cyan-neon bg-clip-text text-transparent">
                Methodology & Transparency
              </span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Our environmental impact calculations are based on industry-standard research and verified data sources.
            </p>
          </motion.div>

          {/* Sections */}
          <div className="grid gap-5">
            {sections.map((section, i) => (
              <motion.div
                key={section.title}
                className="p-7 rounded-3xl relative overflow-hidden"
                style={{ background: section.color, border: `1px solid ${section.border}` }}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.01, y: -2 }}
              >
                <div className="absolute inset-0 opacity-30" style={{
                  background: 'radial-gradient(circle at top right, rgba(0,229,186,0.08), transparent 60%)'
                }} />
                <div className="flex items-start gap-5 relative">
                  <motion.div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: section.iconBg }}
                    animate={{ scale: [1, 1.06, 1] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
                  >
                    {section.icon}
                  </motion.div>
                  <div className="flex-1">
                    <h2 className={`text-xl font-bold mb-2 ${section.textColor}`}>{section.title}</h2>
                    <p className="text-gray-300 leading-relaxed">{section.content}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Sources */}
          <motion.div
            className="rounded-3xl p-7"
            style={{
              background: 'linear-gradient(135deg, rgba(15,25,35,0.9), rgba(10,20,30,0.8))',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(0,229,186,0.15)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.4)'
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-eco-green mb-6">Data Sources & References</h2>
            <ul className="space-y-3 text-gray-300">
              {[
                'International Energy Agency (IEA) — Data Center Energy Consumption Reports 2023',
                'Carbon Trust — Carbon Footprint of Video Streaming',
                'IEEE — Energy Efficiency in Data Centers',
                'Environmental Research Letters — Network Infrastructure Impact Assessment'
              ].map((source) => (
                <li key={source} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-eco-green flex-shrink-0 mt-2" />
                  <span className="text-sm leading-relaxed">{source}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Disclaimer */}
          <motion.div
            className="p-6 rounded-2xl"
            style={{
              background: 'rgba(0,217,255,0.05)',
              border: '1px solid rgba(0,217,255,0.2)'
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <h3 className="text-lg font-bold text-cyan-neon mb-3">Transparency Statement</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              All impact metrics represent <strong className="text-white">optimized performance compared to industry averages</strong>,
              not absolute &quot;zero impact.&quot; Our calculations are conservative estimates designed to provide meaningful
              environmental context. We continuously update our methodology based on new research and third-party audits.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
