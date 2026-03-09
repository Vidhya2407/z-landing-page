import React from 'react';
import { useTheme } from '../context/ThemeContext.jsx';
import { useScrollPosition } from '../hooks/useScrollPosition.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';

/**
 * PageLayout Component
 * Provides consistent spacing to account for fixed header
 * Prevents content from being hidden under navigation
 */
const PageLayout = ({ children, hasHero = false }) => {
  const { theme } = useTheme();
  const { isScrolled } = useScrollPosition(80);
  const isMobile = useMediaQuery('(max-width: 1023px)');

  // Calculate header height based on state
  const getHeaderHeight = () => {
    if (isMobile) {
      return isScrolled ? 52 : 56; // Mobile header heights
    }
    return isScrolled ? 44 : 48; // Desktop header heights
  };

  const headerHeight = getHeaderHeight();

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: theme === 'light' ? '#F0F4F7' : '#121212',
      transition: 'background-color 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    content: {
      paddingTop: hasHero ? `${headerHeight}px` : `${headerHeight + 16}px`,
      transition: 'padding-top 0.3s cubic-bezier(0.28, 0.11, 0.32, 1)',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        {children}
      </div>
    </div>
  );
};

export default PageLayout;
