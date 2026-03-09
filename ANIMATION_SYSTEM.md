# Zero-Carbon Animation System
## Futuristic Climate-Technology Themed Website Animations

### Overview
A comprehensive, performance-optimized animation system featuring:
- **60fps smooth animations** with GPU acceleration
- **Glassmorphism effects** with premium blur and transparency
- **Soft green energy glow** effects symbolizing sustainability
- **Carbon reduction particle motion** with interactive physics
- **Layered depth scrolling** (parallax effects)
- **Floating ambient elements** with natural motion
- **Cinematic section transitions** with depth and blur
- **Dark eco-tech backgrounds** with ambient lighting

---

## Components

### 1. **AnimationSystem**
Main orchestration component that wraps your entire app or sections.

```jsx
import AnimationSystem from './components/AnimationSystem.jsx';

<AnimationSystem 
  variant="full"                    // 'full', 'minimal', 'particles-only', 'ambient-only'
  enableParticles={true}
  enableFloatingElements={true}
  particleConfig={{
    count: 50,
    speed: 1,
    size: 'medium',                 // 'small', 'medium', 'large'
    color: '#00eaaf',
    opacity: 0.6,
    interactive: true
  }}
  floatingConfig={{
    elements: 3,
    variant: 'orbs'                 // 'orbs', 'grid', 'waves', 'glow'
  }}
>
  <YourContent />
</AnimationSystem>
```

**Variants:**
- `full`: All effects enabled (particles, floating elements, ambient glow, grid)
- `minimal`: Only background and ambient glow
- `particles-only`: Just carbon particles
- `ambient-only`: Floating elements and glow only

---

### 2. **CarbonParticles**
Interactive particle system symbolizing carbon reduction.

```jsx
import CarbonParticles from './components/CarbonParticles.jsx';

<div style={{ position: 'relative', height: '100vh' }}>
  <CarbonParticles 
    count={50}
    speed={1}
    size="medium"
    color="#00eaaf"
    opacity={0.6}
    interactive={true}
  />
</div>
```

**Features:**
- Mouse repulsion interaction
- Particle connections (web effect)
- Pulsing glow animation
- Boundary wrapping
- Performance optimized with IntersectionObserver

---

### 3. **FloatingElements**
Ambient floating UI elements for atmosphere.

```jsx
import FloatingElements from './components/FloatingElements.jsx';

<div style={{ position: 'relative', height: '100vh' }}>
  <FloatingElements 
    elements={3}
    variant="orbs"    // 'orbs', 'grid', 'waves', 'glow'
  />
</div>
```

**Variants:**
- `orbs`: Floating circular gradient orbs
- `grid`: Vertical scanning lines
- `waves`: Bottom wave animation
- `glow`: Central ambient glow

---

### 4. **ParallaxSection**
Layered depth scrolling for cinematic effects.

```jsx
import ParallaxSection from './components/ParallaxSection.jsx';

<ParallaxSection 
  speed={0.5}               // 0.0 - 1.0
  direction="vertical"      // 'vertical', 'horizontal'
  background="#0B0B0C"
>
  <YourContent />
</ParallaxSection>
```

---

## Custom Hooks

### 1. **useParallax**
```jsx
import { useParallax } from './hooks/useParallax.js';

const { ref, offset, isVisible } = useParallax(0.5, 'y');

<div 
  ref={ref} 
  style={{ 
    transform: `translate3d(0, ${offset.y}px, 0)` 
  }}
>
  Content
</div>
```

**Parameters:**
- `speed`: 0.0 - 1.0 (parallax intensity)
- `direction`: 'y', 'x', or 'both'

---

### 2. **useMouseParallax**
```jsx
import { useMouseParallax } from './hooks/useParallax.js';

const { ref, offset } = useMouseParallax(20);

<div 
  ref={ref} 
  style={{ 
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` 
  }}
>
  Interactive Card
</div>
```

---

### 3. **useRevealAnimation**
```jsx
import { useRevealAnimation } from './hooks/useIntersectionAnimation.js';

const { ref, isVisible, style } = useRevealAnimation({
  direction: 'up',      // 'up', 'down', 'left', 'right', 'fade'
  distance: 50,
  duration: 0.8,
  delay: 0,
  threshold: 0.1,
  triggerOnce: true
});

<div ref={ref} style={style}>
  Content reveals on scroll
</div>
```

---

### 4. **useStaggeredAnimation**
```jsx
import { useStaggeredAnimation } from './hooks/useIntersectionAnimation.js';

const { ref, visibleItems } = useStaggeredAnimation(6, {
  staggerDelay: 100,
  threshold: 0.3,
  triggerOnce: true
});

<div ref={ref}>
  {items.map((item, index) => (
    <div 
      key={index}
      style={{
        opacity: visibleItems.has(index) ? 1 : 0,
        transform: visibleItems.has(index) 
          ? 'translateY(0)' 
          : 'translateY(40px)',
        transition: 'all 0.6s ease'
      }}
    >
      {item}
    </div>
  ))}
</div>
```

---

### 5. **useScrollProgress**
```jsx
import { useScrollProgress } from './hooks/useIntersectionAnimation.js';

const { ref, progress } = useScrollProgress();

<div ref={ref}>
  <div 
    style={{ 
      width: `${progress * 100}%`,
      height: '4px',
      background: 'linear-gradient(90deg, #00eaaf, #00846c)'
    }} 
  />
</div>
```

---

## CSS Animation Classes

### Glassmorphism
```jsx
<div className="glass-card premium-lift">
  Glassmorphic card with hover lift
</div>
```

### Energy Effects
```jsx
<div className="energy-glow">Energy pulsing glow</div>
<div className="eco-glow">Eco-friendly soft glow</div>
<div className="quantum-glow">Multi-color quantum effect</div>
```

### Carbon Particles
```jsx
<div className="carbon-particle">Rising carbon reduction particle</div>
```

### Floating Motion
```jsx
<div className="float-element">Subtle floating motion</div>
<div className="breeze-effect">Wind-like breeze animation</div>
```

### Shimmer & Holographic
```jsx
<div className="shimmer-gradient">Shimmer sweep effect</div>
<div className="holographic">Holographic color shift</div>
```

### Section Transitions
```jsx
<section className="section-transition">
  Cinematic reveal with blur
</section>

<div className="fade-in-premium">Premium fade-in</div>
<div className="scale-in-premium">Elastic scale-in</div>
<div className="depth-reveal">3D depth reveal</div>
```

### Interactive Effects
```jsx
<div className="energy-wave">Animated energy wave overlay</div>
<div className="morph-card">Morphing border radius</div>
<div className="data-stream">Vertical data streaming</div>
```

### Staggered Delays
```jsx
<div className="fade-in-premium stagger-reveal-1">Delay 0.1s</div>
<div className="fade-in-premium stagger-reveal-2">Delay 0.2s</div>
<div className="fade-in-premium stagger-reveal-3">Delay 0.3s</div>
<!-- ... up to stagger-reveal-6 -->
```

---

## Performance Optimization

### GPU Acceleration
All animations use `transform` and `opacity` for GPU acceleration:
```css
.gpu-accelerated {
  transform: translate3d(0, 0, 0);
  backface-visibility: hidden;
  perspective: 1000px;
}
```

### Will-Change Hints
Critical animations declare `will-change`:
```jsx
<div style={{ willChange: 'transform, opacity' }}>
  Optimized element
</div>
```

### Intersection Observer
Components only animate when visible:
```jsx
useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => setIsVisible(entry.isIntersecting),
    { threshold: 0 }
  );
  // ...
}, []);
```

### Reduced Motion Support
Respects user preferences:
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Usage Examples

### Basic Page with Particles
```jsx
import AnimationSystem from './components/AnimationSystem.jsx';

function MyPage() {
  return (
    <AnimationSystem variant="particles-only">
      <h1>My Content</h1>
    </AnimationSystem>
  );
}
```

### Full Experience Section
```jsx
import AnimationSystem from './components/AnimationSystem.jsx';
import { useRevealAnimation } from './hooks/useIntersectionAnimation.js';

function HeroSection() {
  const { ref, style } = useRevealAnimation({ direction: 'up' });
  
  return (
    <AnimationSystem variant="full">
      <section ref={ref} style={style}>
        <h1 className="fade-in-premium">
          The Future is Green
        </h1>
        <div className="glass-card energy-glow premium-lift">
          <p>Carbon-neutral streaming platform</p>
        </div>
      </section>
    </AnimationSystem>
  );
}
```

### Parallax Hero
```jsx
import ParallaxSection from './components/ParallaxSection.jsx';
import { useParallax } from './hooks/useParallax.js';

function ParallaxHero() {
  const layer1 = useParallax(0.3, 'y');
  const layer2 = useParallax(0.6, 'y');
  
  return (
    <ParallaxSection speed={0.5}>
      <div ref={layer2.ref} style={{ transform: `translateY(${layer2.offset.y}px)` }}>
        <div className="eco-glow">Background Layer</div>
      </div>
      <div ref={layer1.ref} style={{ transform: `translateY(${layer1.offset.y}px)` }}>
        <h1 className="quantum-glow">Foreground Content</h1>
      </div>
    </ParallaxSection>
  );
}
```

### Interactive Card Grid
```jsx
import { useMouseParallax } from './hooks/useParallax.js';

function CardGrid() {
  const card1 = useMouseParallax(20);
  const card2 = useMouseParallax(15);
  
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
      <div 
        ref={card1.ref}
        className="glass-card morph-card"
        style={{
          transform: `translate3d(${card1.offset.x}px, ${card1.offset.y}px, 0)`,
          transition: 'transform 0.3s ease'
        }}
      >
        Interactive Card 1
      </div>
      <div 
        ref={card2.ref}
        className="glass-card holographic"
        style={{
          transform: `translate3d(${card2.offset.x}px, ${card2.offset.y}px, 0)`,
          transition: 'transform 0.3s ease'
        }}
      >
        Interactive Card 2
      </div>
    </div>
  );
}
```

---

## Color Palette

### Primary Green Energy Colors
```css
--eco-primary: #00eaaf;    /* Bright eco green */
--eco-mid: #00c49a;        /* Mid green */
--eco-dark: #00846c;       /* Deep forest green */
```

### Background Gradients
```css
/* Light Mode */
background: linear-gradient(180deg, #FFFFFF 0%, #F5F5F7 50%, #FFFFFF 100%);

/* Dark Mode */
background: linear-gradient(180deg, #0B0B0C 0%, #161617 50%, #0B0B0C 100%);
```

### Glow Effects
```css
box-shadow: 
  0 0 20px rgba(0, 234, 175, 0.4),
  0 0 40px rgba(0, 234, 175, 0.2),
  0 0 60px rgba(0, 234, 175, 0.1);
```

---

## Best Practices

1. **Layer animations** - Don't apply too many effects to one element
2. **Use GPU-accelerated properties** - Stick to `transform` and `opacity`
3. **Respect reduced motion** - Always include accessibility support
4. **Optimize particle counts** - Use 30-60 particles for best performance
5. **Lazy load animations** - Use IntersectionObserver for off-screen elements
6. **Test on low-end devices** - Ensure 60fps on mobile
7. **Combine effects thoughtfully** - Energy glow + glass card works well
8. **Use appropriate variants** - Full variant for hero, minimal for content sections

---

## Browser Support

- **Chrome/Edge**: Full support (90+)
- **Firefox**: Full support (88+)
- **Safari**: Full support (14+)
- **Mobile**: iOS 14+, Android Chrome 90+

---

## Performance Metrics

Target metrics for optimal experience:
- **60fps** animation frame rate
- **< 5% CPU** usage on idle
- **< 50ms** interaction response time
- **GPU acceleration** for all transforms
- **Lazy loading** for off-screen elements

---

## Troubleshooting

### Particles not showing
- Check `z-index` layering
- Verify `position: relative` on parent
- Ensure canvas has dimensions

### Animations stuttering
- Reduce particle count
- Check `will-change` declarations
- Verify GPU acceleration is active

### Memory leaks
- Ensure cleanup in `useEffect` return
- Cancel animation frames on unmount
- Disconnect IntersectionObservers

---

## Demo
See `AnimationShowcase.jsx` for comprehensive examples of all features.

---

**Built with ❤️ for a sustainable future by Zero-Carbon**
