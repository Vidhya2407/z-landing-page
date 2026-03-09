import React, { useEffect } from 'react';
import SecurityUtils from '../utils/security.js';

const SecurityProvider = ({ children }) => {
  useEffect(() => {
    SecurityUtils.preventClickjacking();
    
    SecurityUtils.enforceHTTPS();
    
    const handleContextMenu = (e) => {
      if (process.env.NODE_ENV === 'production') {
        e.preventDefault();
      }
    };
    
    document.addEventListener('contextmenu', handleContextMenu);
    
    const handleKeyDown = (e) => {
      if (process.env.NODE_ENV === 'production') {
        if ((e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'C' || e.key === 'J')) ||
            (e.key === 'F12')) {
          e.preventDefault();
        }
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    
    const consoleMethods = ['log', 'debug', 'info', 'warn', 'error'];
    const savedConsole = {};
    
    if (process.env.NODE_ENV === 'production') {
      consoleMethods.forEach(method => {
        savedConsole[method] = console[method];
        console[method] = () => {};
      });
    }
    
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      
      if (process.env.NODE_ENV === 'production') {
        consoleMethods.forEach(method => {
          console[method] = savedConsole[method];
        });
      }
    };
  }, []);

  return <>{children}</>;
};

export default SecurityProvider;
