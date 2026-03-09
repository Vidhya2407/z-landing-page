'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { useNavigationStore } from '../../lib/stores/navigationStore';

interface PageWrapperProps {
  children: React.ReactNode;
}

export default function PageWrapper({ children }: PageWrapperProps) {
  const { activeMainCategory } = useNavigationStore();
  const showSubHeader = activeMainCategory !== 'home';

  // Main header: 70px, Sub header: 60px
  const topPadding = showSubHeader ? 130 : 70;

  return (
    <motion.div
      className="min-h-screen"
      style={{ paddingTop: `${topPadding}px` }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}
