import { useState, useEffect, useRef } from 'react';

export const useParallax = (speed = 0.5, direction = 'y') => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!elementRef.current || !isVisible) return;

      const rect = elementRef.current.getBoundingClientRect();
      const scrollProgress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const movement = (scrollProgress - 0.5) * 100 * speed;

      if (direction === 'y') {
        setOffset({ x: 0, y: movement });
      } else if (direction === 'x') {
        setOffset({ x: movement, y: 0 });
      } else if (direction === 'both') {
        setOffset({ x: movement * 0.5, y: movement });
      }
    };

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    // Intersection Observer
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) handleScroll();
      },
      { threshold: 0, rootMargin: '200px' }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, [speed, direction, isVisible]);

  return { ref: elementRef, offset, isVisible };
};

export const useMouseParallax = (strength = 20) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const elementRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!elementRef.current) return;

      const rect = elementRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) / rect.width;
      const deltaY = (e.clientY - centerY) / rect.height;

      setOffset({
        x: deltaX * strength,
        y: deltaY * strength
      });
    };

    const element = elementRef.current;
    if (element) {
      element.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      if (element) {
        element.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, [strength]);

  return { ref: elementRef, offset };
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

export default useParallax;
