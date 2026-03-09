'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { contentImages } from '../../lib/images/unsplash';

const marketItems = [
  {
    title: 'Carbon Credits',
    description: 'Verified offset units',
    price: '0.05 ETH',
    imageIdx: 0,
    category: 'Credits',
    badge: 'Popular',
    color: 'rgba(0, 229, 186, 0.15)',
    borderColor: 'rgba(0, 229, 186, 0.3)',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    )
  },
  {
    title: 'Eco Hoodie',
    description: 'Organic cotton, plant dye',
    price: '$49',
    imageIdx: 0,
    category: 'Merch',
    badge: null,
    color: 'rgba(0, 128, 255, 0.1)',
    borderColor: 'rgba(0, 128, 255, 0.2)',
    icon: null
  },
  {
    title: 'Green NFTs',
    description: 'Climate art collection',
    price: '0.1 ETH',
    imageIdx: 1,
    category: 'NFT',
    badge: 'New',
    color: 'rgba(147, 51, 234, 0.1)',
    borderColor: 'rgba(147, 51, 234, 0.25)',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
      </svg>
    )
  },
  {
    title: 'Premium Plan',
    description: '4K + Carbon tracking',
    price: '$9.99/mo',
    imageIdx: null,
    category: 'Plan',
    badge: 'Best Value',
    color: 'rgba(251, 191, 36, 0.1)',
    borderColor: 'rgba(251, 191, 36, 0.25)',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    )
  },
  {
    title: 'Bamboo Bottle',
    description: 'BPA-free, reusable',
    price: '$19',
    imageIdx: 1,
    category: 'Merch',
    badge: null,
    color: 'rgba(0, 229, 186, 0.08)',
    borderColor: 'rgba(0, 229, 186, 0.2)',
    icon: null
  },
  {
    title: 'Offset Package',
    description: 'Annual 5-tonne offset',
    price: '0.03 ETH',
    imageIdx: null,
    category: 'Credits',
    badge: null,
    color: 'rgba(0, 229, 186, 0.08)',
    borderColor: 'rgba(0, 229, 186, 0.15)',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
      </svg>
    )
  },
  {
    title: 'Zero Waste Kit',
    description: 'Complete starter bundle',
    price: '$35',
    imageIdx: 2,
    category: 'Merch',
    badge: 'Bundle',
    color: 'rgba(0, 200, 80, 0.08)',
    borderColor: 'rgba(0, 200, 80, 0.2)',
    icon: null
  },
  {
    title: 'Plantable T-Shirt',
    description: 'Grows wildflowers',
    price: '$29',
    imageIdx: 3,
    category: 'Merch',
    badge: null,
    color: 'rgba(0, 229, 186, 0.06)',
    borderColor: 'rgba(0, 229, 186, 0.12)',
    icon: null
  }
];

const categories = ['All', 'Merch', 'Credits', 'NFT', 'Plan'];

export default function MarketplacePage() {
  const [activeCategory, setActiveCategory] = React.useState('All');

  const filtered = activeCategory === 'All'
    ? marketItems
    : marketItems.filter(item => item.category === activeCategory);

  return (
    <main
      className="min-h-screen relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0A0F18 0%, #0D1B2A 55%, #0A0F18 100%)' }}
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Image
          src={contentImages.climate[0].url}
          alt=""
          fill
          className="object-cover opacity-[0.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-base/80 via-dark-base/90 to-dark-base" />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: '500px',
            height: '500px',
            top: '-15%',
            right: '-8%',
            background: 'radial-gradient(circle, rgba(0, 229, 186, 0.1) 0%, transparent 70%)',
            filter: 'blur(60px)'
          }}
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 12, repeat: Infinity }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: '380px',
            height: '380px',
            bottom: '-8%',
            left: '-5%',
            background: 'radial-gradient(circle, rgba(147, 51, 234, 0.08) 0%, transparent 70%)',
            filter: 'blur(50px)'
          }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 10, repeat: Infinity, delay: 4 }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-10">
        {/* Header */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-5 mb-6">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{
                background: 'linear-gradient(135deg, rgba(0, 229, 186, 0.4), rgba(147, 51, 234, 0.3))',
                border: '1px solid rgba(0, 229, 186, 0.3)',
                boxShadow: '0 0 28px rgba(0, 229, 186, 0.15)'
              }}
            >
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z" />
              </svg>
            </div>
            <div>
              <h1 className="text-4xl font-black text-white tracking-tight">Green Marketplace</h1>
              <p className="text-gray-400 mt-0.5">Carbon credits, eco merch, and sustainable digital goods</p>
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2 flex-wrap">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-1.5 rounded-full text-sm font-medium"
                style={{
                  background: activeCategory === cat ? 'rgba(0, 229, 186, 0.15)' : 'rgba(255, 255, 255, 0.04)',
                  border: `1px solid ${activeCategory === cat ? 'rgba(0, 229, 186, 0.4)' : 'rgba(255, 255, 255, 0.08)'}`,
                  color: activeCategory === cat ? 'rgb(0, 229, 186)' : 'rgb(156, 163, 175)'
                }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Featured Banner */}
        <motion.div
          className="relative rounded-3xl overflow-hidden mb-10 cursor-pointer group"
          style={{ height: '200px' }}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 }}
        >
          <Image
            src={contentImages.climate[1].url}
            alt="Marketplace featured"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to right, rgba(10,15,24,0.97) 0%, rgba(10,15,24,0.65) 60%, rgba(10,15,24,0.2) 100%)'
            }}
          />
          <div className="absolute inset-0 p-8 flex flex-col justify-center">
            <span
              className="text-[10px] font-bold uppercase tracking-[0.15em] px-3 py-1 rounded-full w-fit mb-3"
              style={{
                background: 'rgba(0, 229, 186, 0.15)',
                border: '1px solid rgba(0, 229, 186, 0.3)',
                color: 'rgb(0, 229, 186)'
              }}
            >
              Featured Drop
            </span>
            <h2 className="text-3xl font-black text-white mb-1">Annual Carbon Offset Bundle</h2>
            <p className="text-gray-300 text-sm">Offset 10 tonnes of CO₂ — enough for one average household</p>
          </div>
        </motion.div>

        {/* Items Grid */}
        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-5">
          {activeCategory === 'All' ? 'All Items' : activeCategory}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {filtered.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer flex flex-col"
              style={{
                background: item.color,
                border: `1px solid ${item.borderColor}`,
                backdropFilter: 'blur(12px)',
                transition: 'all 0.25s ease'
              }}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Image or icon area */}
              <div className="relative h-36 overflow-hidden">
                {item.imageIdx !== null && contentImages.merchandise[item.imageIdx] ? (
                  <>
                    <Image
                      src={contentImages.merchandise[item.imageIdx].url}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,15,24,0.8)] to-transparent" />
                  </>
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center"
                    style={{ background: item.color }}
                  >
                    <div style={{ color: 'rgb(0, 229, 186)' }}>
                      {item.icon}
                    </div>
                  </div>
                )}
                {item.badge && (
                  <div
                    className="absolute top-2 left-2 px-2 py-0.5 rounded-lg text-[10px] font-bold"
                    style={{
                      background: 'rgba(0, 229, 186, 0.2)',
                      border: '1px solid rgba(0, 229, 186, 0.4)',
                      color: 'rgb(0, 229, 186)'
                    }}
                  >
                    {item.badge}
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-4 flex flex-col flex-1">
                <p className="text-white font-semibold text-sm mb-0.5">{item.title}</p>
                <p className="text-gray-500 text-xs mb-3">{item.description}</p>
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-eco-green-bright font-bold text-sm">{item.price}</span>
                  <motion.button
                    className="text-xs px-3 py-1 rounded-full font-medium"
                    style={{
                      background: 'rgba(0, 229, 186, 0.1)',
                      border: '1px solid rgba(0, 229, 186, 0.25)',
                      color: 'rgb(0, 229, 186)'
                    }}
                    whileHover={{ scale: 1.05 }}
                  >
                    Buy
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
