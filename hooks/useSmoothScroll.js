import { useEffect, useRef, useState } from 'react';

export const useSmoothScroll = (options = {}) => {
  const {
    speed = 0.08,
    ease = 0.1,
    enabled = true
  } = options;

  const scrollRef = useRef(null);
  const [currentScroll, setCurrentScroll] = useState(0);
  const [targetScroll, setTargetScroll] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;

    const updateScroll = () => {
      setTargetScroll(window.scrollY);
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();

    return () => {
      window.removeEventListener('scroll', updateScroll);
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const animate = () => {
      setCurrentScroll(prev => {
        const delta = targetScroll - prev;
        const newScroll = prev + delta * ease;
        
        if (Math.abs(delta) < 0.1) {
          return targetScroll;
        }
        
        return newScroll;
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [targetScroll, ease, enabled]);

  return {
    currentScroll,
    targetScroll,
    scrollProgress: currentScroll / (document.documentElement.scrollHeight - window.innerHeight)
  };
};

export const useScrollDirection = () => {
  const [scrollDirection, setScrollDirection] = useState('up');
  const [lastScroll, setLastScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      
      if (currentScroll > lastScroll && currentScroll > 50) {
        setScrollDirection('down');
      } else if (currentScroll < lastScroll) {
        setScrollDirection('up');
      }
      
      setLastScroll(currentScroll);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScroll]);

  return scrollDirection;
};

export const useScrollVelocity = () => {
  const [velocity, setVelocity] = useState(0);
  const lastScrollY = useRef(0);
  const lastTimestamp = useRef(Date.now());

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          const currentTime = Date.now();
          
          const distance = currentScrollY - lastScrollY.current;
          const time = Math.max(currentTime - lastTimestamp.current, 1);
          const calculatedVelocity = Math.abs(distance / time);

          setVelocity(calculatedVelocity);

          lastScrollY.current = currentScrollY;
          lastTimestamp.current = currentTime;

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return velocity;
};

export default useSmoothScroll;
