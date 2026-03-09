import React, { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

const PageTransition = ({ children, pageKey }) => {
  const [isVisible, setIsVisible] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    setIsVisible(false);
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 50);

    return () => clearTimeout(timer);
  }, [pageKey]);

  const styles = {
    container: {
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1), transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      willChange: 'opacity, transform',
    },
  };

  return <div style={styles.container}>{children}</div>;
};

export default PageTransition;
