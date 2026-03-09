import { useState, useEffect, useRef } from 'react';

export const useIntersectionAnimation = (options = {}) => {
  const {
    threshold = 0.1,
    rootMargin = '0px',
    triggerOnce = true,
    delay = 0,
    animationClass = 'animate-in'
  } = options;

  const [isVisible, setIsVisible] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && (!triggerOnce || !hasTriggered)) {
          setTimeout(() => {
            setIsVisible(true);
            setHasTriggered(true);
          }, delay);
        } else if (!triggerOnce && !entry.isIntersecting) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [threshold, rootMargin, triggerOnce, delay, hasTriggered]);

  return { ref: elementRef, isVisible };
};

export const useScrollProgress = () => {
  const [progress, setProgress] = useState(0);
  const elementRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!elementRef.current) return;

      const rect = elementRef.current.getBoundingClientRect();
      const elementHeight = rect.height;
      const elementTop = rect.top;
      const windowHeight = window.innerHeight;

      const scrollableHeight = elementHeight + windowHeight;
      const scrolled = windowHeight - elementTop;
      const scrollProgress = Math.max(0, Math.min(1, scrolled / scrollableHeight));

      setProgress(scrollProgress);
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

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return { ref: elementRef, progress };
};

export const useStaggeredAnimation = (count, options = {}) => {
  const {
    threshold = 0.1,
    staggerDelay = 100,
    triggerOnce = true
  } = options;

  const [visibleItems, setVisibleItems] = useState(new Set());
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Stagger the visibility
          Array.from({ length: count }).forEach((_, index) => {
            setTimeout(() => {
              setVisibleItems(prev => new Set([...prev, index]));
            }, index * staggerDelay);
          });

          if (triggerOnce) {
            observer.disconnect();
          }
        } else if (!triggerOnce) {
          setVisibleItems(new Set());
        }
      },
      { threshold }
    );

    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [count, staggerDelay, threshold, triggerOnce]);

  return { ref: elementRef, visibleItems };
};

export const useRevealAnimation = (options = {}) => {
  const {
    direction = 'up', // 'up', 'down', 'left', 'right', 'fade'
    distance = 50,
    duration = 0.8,
    delay = 0,
    threshold = 0.1,
    triggerOnce = true
  } = options;

  const { ref, isVisible } = useIntersectionAnimation({ threshold, triggerOnce, delay });

  const getTransform = () => {
    if (!isVisible) {
      switch (direction) {
        case 'up':
          return `translate3d(0, ${distance}px, 0)`;
        case 'down':
          return `translate3d(0, -${distance}px, 0)`;
        case 'left':
          return `translate3d(${distance}px, 0, 0)`;
        case 'right':
          return `translate3d(-${distance}px, 0, 0)`;
        default:
          return 'translate3d(0, 0, 0)';
      }
    }
    return 'translate3d(0, 0, 0)';
  };

  const style = {
    opacity: isVisible ? 1 : 0,
    transform: getTransform(),
    transition: `opacity ${duration}s cubic-bezier(0.4, 0, 0.2, 1), transform ${duration}s cubic-bezier(0.4, 0, 0.2, 1)`,
    willChange: 'opacity, transform'
  };

  return { ref, isVisible, style };
};

export default useIntersectionAnimation;
