'use client';
import React from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useNavigationStore, MainCategory } from '../../lib/stores/navigationStore';
import SubHeader from './SubHeader';

interface NavItem {
  id: MainCategory;
  label: string;
  path: string;
}

const mainNavItems: NavItem[] = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'music', label: 'Music', path: '/music' },
  { id: 'shorts', label: 'Shorts', path: '/shorts' },
  { id: 'movies', label: 'Movies', path: '/movies' },
  { id: 'sports', label: 'Sports', path: '/sports' },
  { id: 'gaming', label: 'Gaming', path: '/gaming' },
  { id: 'live', label: 'Live', path: '/live' },
  { id: 'meetings', label: 'Meetings', path: '/meetings' },
  { id: 'marketplace', label: 'Marketplace', path: '/marketplace' }
];

export default function DualLayerHeader() {
  const pathname = usePathname();
  const { activeMainCategory, setMainCategory } = useNavigationStore();
  const { scrollY } = useScroll();
  
  const [carbonSaved, setCarbonSaved] = React.useState(0);
  const [searchExpanded, setSearchExpanded] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [subscribeModalOpen, setSubscribeModalOpen] = React.useState(false);
  const [email, setEmail] = React.useState('');

  const headerOpacity = useTransform(scrollY, [0, 100], [0.9, 0.98]);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCarbonSaved(prev => prev + Math.random() * 0.015);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  React.useEffect(() => {
    const categoryFromPath = mainNavItems.find(item => 
      pathname === item.path || (item.path !== '/' && pathname.startsWith(item.path))
    );
    if (categoryFromPath && categoryFromPath.id !== activeMainCategory) {
      setMainCategory(categoryFromPath.id);
    }
  }, [pathname, activeMainCategory, setMainCategory]);

  const showSubHeader = activeMainCategory !== 'home';

  const handleSubscribeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Subscribing email:', email);
    setSubscribeModalOpen(false);
    setEmail('');
  };

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          height: '70px',
          backgroundColor: `rgba(10, 20, 30, ${headerOpacity})`,
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(0, 229, 186, 0.08)'
        }}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 30, stiffness: 300, delay: 0.1 }}
      >
        <div className="h-full flex items-center justify-between px-6 lg:px-8 max-w-[1920px] mx-auto">
          
          {/* Left Section: Logo + Nav */}
          <div className="flex items-center gap-8">
            
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <motion.div
                className="relative w-7 h-7 flex-shrink-0"
                whileHover={{ scale: 1.05, rotate: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.18 }}
              >
                <Image
                  src="/logo-z.svg"
                  alt="Zero Logo"
                  width={28}
                  height={28}
                  className="relative drop-shadow-[0_0_12px_rgba(0,229,186,0.3)] group-hover:drop-shadow-[0_0_16px_rgba(0,229,186,0.4)] transition-all duration-300"
                  priority
                />
              </motion.div>
              
              <motion.div 
                className="hidden sm:flex flex-col -space-y-1"
                whileHover={{ x: 2 }}
                transition={{ duration: 0.18 }}
              >
                <span className="text-lg font-bold tracking-tight leading-none bg-gradient-to-r from-eco-green-bright via-eco-green to-eco-green-dark bg-clip-text text-transparent">
                  ZSTREAM
                </span>
                <span className="text-[8px] text-eco-green/40 font-medium tracking-[0.12em] uppercase">
                  Zero Carbon
                </span>
              </motion.div>
            </Link>

            {/* Navigation - Desktop */}
            <nav className="hidden lg:flex items-center gap-7">
              {mainNavItems.map((item) => (
                <Link key={item.id} href={item.path}>
                  <motion.button
                    className="relative text-[0.95rem] font-medium transition-all duration-180"
                    style={{
                      opacity: activeMainCategory === item.id ? 1 : 0.75,
                      color: activeMainCategory === item.id ? 'rgb(0, 229, 186)' : 'rgb(255, 255, 255)'
                    }}
                    onClick={() => setMainCategory(item.id)}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.18 }}
                  >
                    {item.label}
                    
                    {/* Active pill background */}
                    {activeMainCategory === item.id && (
                      <motion.div
                        className="absolute inset-0 -z-10 rounded-full"
                        style={{
                          padding: '8px 18px',
                          margin: '-8px -18px',
                          backgroundColor: 'rgba(0, 229, 186, 0.12)',
                          border: '1px solid rgba(0, 229, 186, 0.25)'
                        }}
                        layoutId="nav-pill"
                        transition={{ type: 'spring', damping: 25, stiffness: 400 }}
                      />
                    )}
                  </motion.button>
                </Link>
              ))}
            </nav>
          </div>

          {/* Right Section: Carbon Badge + Icons */}
          <div className="flex items-center gap-5">
            
            {/* Subscribe now button */}
            <motion.button
              className="hidden md:flex items-center px-6 rounded-full font-bold text-[0.85rem] transition-all"
              style={{
                height: '44px',
                background: 'rgb(0, 229, 186)',
                color: '#0A141E',
                boxShadow: '0 0 20px rgba(0, 229, 186, 0.15)'
              }}
              whileHover={{ scale: 1.04, boxShadow: '0 0 28px rgba(0, 229, 186, 0.25)' }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setSubscribeModalOpen(true)}
            >
              Subscribe now
            </motion.button>

            {/* Carbon Counter Badge - Compact */}
            <motion.div
              className="hidden md:flex items-center gap-2.5 px-4 rounded-full cursor-pointer"
              style={{
                height: '44px',
                background: 'rgba(0, 229, 186, 0.08)',
                border: '1px solid rgba(0, 229, 186, 0.2)'
              }}
              whileHover={{ 
                scale: 1.02,
                backgroundColor: 'rgba(0, 229, 186, 0.1)'
              }}
              transition={{ duration: 0.18 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="w-5 h-5 flex items-center justify-center"
              >
                <svg className="w-4 h-4 text-eco-green-bright" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 20v-8m0 0c-2-2-4-4-4-6a4 4 0 018 0c0 2-2 4-4 6z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 12c2-2 4-4 6-4a3 3 0 010 6c-2 0-4-1-6-2z" />
                  <circle cx="12" cy="20" r="1.5" />
                </svg>
              </motion.div>
              
              <div className="flex items-center gap-1.5">
                <motion.span
                  className="text-[0.95rem] font-semibold text-eco-green-bright"
                  key={carbonSaved.toFixed(2)}
                  initial={{ opacity: 0, y: -3 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {carbonSaved.toFixed(2)}
                </motion.span>
                <span className="text-[0.85rem] text-eco-green/70 font-medium">kg</span>
              </div>
            </motion.div>

            {/* Search */}
            <motion.div
              className="relative"
              initial={false}
              animate={{ width: searchExpanded ? 220 : 40 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            >
              <AnimatePresence mode="wait">
                {searchExpanded ? (
                  <motion.div
                    key="input"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <input
                      type="text"
                      placeholder="Search..."
                      className="w-full h-10 px-4 pr-10 rounded-full text-sm text-white placeholder:text-gray-500 focus:outline-none transition-all duration-180"
                      style={{
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(255, 255, 255, 0.08)'
                      }}
                      autoFocus
                      onBlur={() => setTimeout(() => setSearchExpanded(false), 150)}
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                  </motion.div>
                ) : (
                  <motion.button
                    key="button"
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-180"
                    style={{
                      background: 'rgba(255, 255, 255, 0.04)'
                    }}
                    onClick={() => setSearchExpanded(true)}
                    whileHover={{ 
                      backgroundColor: 'rgba(0, 229, 186, 0.12)'
                    }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.18 }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <svg className="w-4 h-4 text-gray-400 transition-colors duration-180 hover:text-eco-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </motion.button>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Notifications */}
            <motion.button
              className="hidden md:flex w-10 h-10 rounded-full items-center justify-center relative transition-all duration-180"
              style={{
                background: 'rgba(255, 255, 255, 0.04)'
              }}
              whileHover={{ 
                backgroundColor: 'rgba(0, 229, 186, 0.12)'
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.18 }}
            >
              <svg className="w-4 h-4 text-gray-400 transition-colors duration-180 hover:text-eco-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
            </motion.button>

            {/* Profile */}
            <motion.button
              className="w-10 h-10 rounded-full relative overflow-hidden transition-all duration-180"
              style={{
                background: 'linear-gradient(135deg, rgba(0, 128, 255, 0.7), rgba(0, 229, 186, 0.7))',
                border: '1px solid rgba(255, 255, 255, 0.15)'
              }}
              whileHover={{ 
                scale: 1.05,
                borderColor: 'rgba(0, 229, 186, 0.4)'
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.18 }}
            >
              <div className="w-full h-full flex items-center justify-center text-white font-semibold text-sm">
                Z
              </div>
            </motion.button>

            {/* Mobile Menu Toggle */}
            <motion.button
              className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center transition-all duration-180"
              style={{
                background: 'rgba(255, 255, 255, 0.04)'
              }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              whileHover={{ 
                backgroundColor: 'rgba(0, 229, 186, 0.12)'
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.18 }}
            >
              <svg className="w-5 h-5 text-eco-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed top-[70px] left-0 right-0 z-40 lg:hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <div className="m-4 p-4 rounded-2xl" style={{
              background: 'rgba(10, 20, 30, 0.95)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(0, 229, 186, 0.15)'
            }}>
              <nav className="grid grid-cols-3 gap-2">
                {mainNavItems.map((item) => (
                  <Link key={item.id} href={item.path} onClick={() => setMobileMenuOpen(false)}>
                    <motion.div
                      className={`p-3 rounded-xl text-center text-xs font-medium ${
                        activeMainCategory === item.id
                          ? 'text-eco-green-bright'
                          : 'text-gray-400'
                      }`}
                      style={{
                        background: activeMainCategory === item.id 
                          ? 'rgba(0, 229, 186, 0.12)' 
                          : 'transparent',
                        border: activeMainCategory === item.id
                          ? '1px solid rgba(0, 229, 186, 0.25)'
                          : '1px solid transparent'
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {item.label}
                    </motion.div>
                  </Link>
                ))}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sub Header */}
      {showSubHeader && <SubHeader />}

      {/* Subscribe Modal */}
      <AnimatePresence>
        {subscribeModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSubscribeModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md overflow-hidden rounded-3xl p-8 shadow-2xl"
              style={{
                background: 'rgba(20, 30, 40, 0.95)',
                border: '1px solid rgba(0, 229, 186, 0.2)',
                backdropFilter: 'blur(20px)'
              }}
            >
              <button 
                onClick={() => setSubscribeModalOpen(false)}
                className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <h3 className="text-2xl font-bold text-white mb-6 pr-8">Subscribe now</h3>
              
              <form onSubmit={handleSubscribeSubmit} className="flex gap-3">
                <input
                  type="email"
                  placeholder="enter email address"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-eco-green/50 transition-colors"
                  autoFocus
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl font-bold text-sm transition-all"
                  style={{
                    background: 'rgb(0, 229, 186)',
                    color: '#0A141E'
                  }}
                >
                  Submit
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
