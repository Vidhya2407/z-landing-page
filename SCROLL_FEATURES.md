# Dynamic Scrolling Features for Zero-Carbon Platform

## Overview
The Zero-Carbon platform now includes comprehensive dynamic scrolling features that create an immersive, Apple-like experience.

## Features Implemented

### 1. **Smooth Native Scroll**
- HTML/CSS smooth scroll behavior
- Overscroll behavior control
- Scroll padding for fixed headers

### 2. **Scroll Progress Bar** 
Component: `ScrollProgressBar.jsx`
- Top-mounted progress indicator
- Gradient shimmer animation
- Theme-aware styling
- Real-time scroll tracking

**Usage:**
```jsx
import ScrollProgressBar from './components/ScrollProgressBar.jsx';

<ScrollProgressBar position="top" />
```

### 3. **Custom Smooth Scroll Hook**
Hook: `useSmoothScroll.js`
- Momentum-based scrolling
- Configurable easing
- Scroll velocity tracking
- Scroll direction detection

**Usage:**
```jsx
import { useSmoothScroll, useScrollDirection, useScrollVelocity } from './hooks/useSmoothScroll.js';

const { currentScroll, targetScroll, scrollProgress } = useSmoothScroll({ 
  speed: 0.08, 
  ease: 0.1 
});

const direction = useScrollDirection(); // 'up' or 'down'
const velocity = useScrollVelocity(); // speed of scrolling
```

### 4. **Dynamic Scroll Reveal**
Hook: `useScrollRevealDynamic.js`
- Intersection Observer based
- Multiple reveal directions (up, down, left, right, scale)
- Configurable delays and durations
- Staggered animations support

**Usage:**
```jsx
import { useScrollRevealDynamic, useStaggeredReveal } from './hooks/useScrollRevealDynamic.js';

// Single element reveal
const { ref, isVisible, style } = useScrollRevealDynamic({
  threshold: 0.1,
  direction: 'up',
  distance: 60,
  duration: 800,
  delay: 200,
  triggerOnce: false
});

<div ref={ref} style={style}>
  Content fades in from bottom
</div>

// Staggered reveal for lists
const { containerRef, visibleItems, isVisible } = useStaggeredReveal(6, 100);

<div ref={containerRef}>
  {items.map((item, i) => (
    <div style={{ 
      opacity: isVisible(i) ? 1 : 0,
      transform: isVisible(i) ? 'translateY(0)' : 'translateY(40px)'
    }}>
      {item.content}
    </div>
  ))}
</div>
```

### 5. **Dynamic Scroll Section**
Component: `DynamicScrollSection.jsx`
- Parallax scrolling
- Scale effects
- Fade effects
- Blur effects
- Optimized performance with Intersection Observer

**Usage:**
```jsx
import DynamicScrollSection from './components/DynamicScrollSection.jsx';

<DynamicScrollSection 
  parallaxSpeed={0.5}
  scaleEffect={true}
  fadeEffect={true}
  blurEffect={false}
>
  <YourContent />
</DynamicScrollSection>
```

### 6. **Enhanced Parallax**
Already integrated: `useParallax.js`
- Scroll-based parallax
- Mouse-based parallax
- Multiple direction support
- Optimized with RAF

**Usage:**
```jsx
import { useParallax, useMouseParallax } from './hooks/useParallax.js';

const layer1 = useParallax(0.3, 'y');
const layer2 = useParallax(0.6, 'y');

<div ref={layer1.ref} style={{ 
  transform: `translateY(${layer1?.offset?.y || 0}px)` 
}}>
  Background Layer
</div>
```

## CSS Classes Available

### Scroll Animations
```css
.scroll-reveal          /* Basic scroll reveal */
.scroll-reveal-left     /* Reveal from left */
.scroll-reveal-right    /* Reveal from right */
.scroll-reveal-scale    /* Scale reveal */
.dynamic-scroll-item    /* Modern dynamic reveal */
```

### Utility Classes
```css
.scroll-smooth          /* Smooth scrolling */
.parallax-bg            /* Optimized parallax */
.scroll-fast            /* Blur on fast scroll */
.scroll-slow            /* Clear on slow scroll */
```

## Performance Optimizations

1. **Intersection Observer** - Only animate visible elements
2. **RequestAnimationFrame** - Smooth 60fps animations
3. **Will-change** - GPU acceleration hints
4. **Passive Listeners** - Improved scroll performance
5. **Transform/Opacity** - Hardware-accelerated properties
6. **Content Visibility** - Auto-contain layout

## Best Practices

### 1. Use Scroll Reveals Sparingly
```jsx
// ✅ Good - Key content areas
<DynamicScrollSection parallaxSpeed={0.3}>
  <HeroSection />
</DynamicScrollSection>

// ❌ Avoid - Every small element
<div style={scrollRevealStyle}>Small text</div>
```

### 2. Combine Effects Wisely
```jsx
// ✅ Good - Complementary effects
<DynamicScrollSection 
  parallaxSpeed={0.5}
  fadeEffect={true}
>

// ❌ Avoid - Too many effects
<DynamicScrollSection 
  parallaxSpeed={0.8}
  scaleEffect={true}
  fadeEffect={true}
  blurEffect={true}
>
```

### 3. Respect User Preferences
```jsx
// Check for reduced motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

<DynamicScrollSection 
  parallaxSpeed={prefersReducedMotion ? 0 : 0.5}
>
```

## Implementation Checklist

- [x] Smooth scroll behavior in CSS
- [x] Scroll progress indicator
- [x] Dynamic scroll hooks
- [x] Scroll reveal animations
- [x] Parallax components
- [x] Performance optimizations
- [x] Theme integration
- [x] Mobile responsiveness

## Browser Support
- Chrome/Edge 88+
- Firefox 87+
- Safari 14+
- iOS Safari 14+

## Next Steps

To add dynamic scrolling to a page:

1. Import scroll components/hooks
2. Wrap sections with `DynamicScrollSection`
3. Add scroll reveals to key elements
4. Test on mobile devices
5. Monitor performance metrics
