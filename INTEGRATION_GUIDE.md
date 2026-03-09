# Integration Guide: Adding Zero-Carbon Animations to Existing Pages

## Quick Start (3 Steps)

### Step 1: Wrap Your Page with AnimationSystem

**Before:**
```jsx
function MyPage() {
  return (
    <div>
      <h1>My Content</h1>
      <p>Some text</p>
    </div>
  );
}
```

**After:**
```jsx
import AnimationSystem from './components/AnimationSystem.jsx';

function MyPage() {
  return (
    <AnimationSystem variant="full">
      <h1>My Content</h1>
      <p>Some text</p>
    </AnimationSystem>
  );
}
```

---

### Step 2: Add CSS Classes to Elements

```jsx
<AnimationSystem variant="full">
  <h1 className="fade-in-premium">My Content</h1>
  <div className="glass-card premium-lift">
    <p>Glassmorphic card with hover effect</p>
  </div>
  <button className="energy-glow">Click Me</button>
</AnimationSystem>
```

---

### Step 3: Add Scroll Animations

```jsx
import AnimationSystem from './components/AnimationSystem.jsx';
import { useRevealAnimation } from './hooks/useIntersectionAnimation.js';

function MyPage() {
  const { ref, style } = useRevealAnimation({ direction: 'up' });
  
  return (
    <AnimationSystem variant="full">
      <div ref={ref} style={style}>
        <h1>Reveals on scroll</h1>
      </div>
    </AnimationSystem>
  );
}
```

---

## Real-World Example: Updating Home.jsx

### Before
```jsx
const Home = () => {
  return (
    <div style={{ minHeight: '100vh' }}>
      <Hero />
      <Features />
      <CTA />
      <AppleFooter />
    </div>
  );
};
```

### After (with animations)
```jsx
import AnimationSystem from './components/AnimationSystem.jsx';
import { useRevealAnimation } from './hooks/useIntersectionAnimation.js';

const Home = () => {
  return (
    <AnimationSystem 
      variant="full"
      enableParticles={true}
      particleConfig={{ count: 40, interactive: true }}
    >
      <Hero />
      <Features />
      <CTA />
      <AppleFooter />
    </AnimationSystem>
  );
};

const Hero = () => {
  const { ref, style } = useRevealAnimation({ direction: 'up', duration: 1 });
  
  return (
    <section ref={ref} style={{ ...style, minHeight: '100vh' }}>
      <h1 className="quantum-glow">Zero-Carbon Platform</h1>
      <p className="fade-in-premium stagger-reveal-1">
        The world's first carbon-negative streaming platform
      </p>
      <button className="energy-glow premium-lift">
        Get Started
      </button>
    </section>
  );
};

const Features = () => {
  const { ref, visibleItems } = useStaggeredAnimation(3, {
    staggerDelay: 150
  });
  
  const features = [
    { icon: '🌱', title: 'Carbon Neutral' },
    { icon: '⚡', title: 'Energy Efficient' },
    { icon: '🔬', title: 'AI Optimized' }
  ];
  
  return (
    <section ref={ref} style={{ padding: '4rem 2rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
        {features.map((feature, i) => (
          <div 
            key={i}
            className="glass-card morph-card"
            style={{
              opacity: visibleItems.has(i) ? 1 : 0,
              transform: visibleItems.has(i) 
                ? 'translateY(0) scale(1)' 
                : 'translateY(40px) scale(0.95)',
              transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)'
            }}
          >
            <div style={{ fontSize: '48px' }}>{feature.icon}</div>
            <h3>{feature.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};
```

---

## Adding to Platform.jsx

```jsx
import AnimationSystem from './components/AnimationSystem.jsx';
import ParallaxSection from './components/ParallaxSection.jsx';
import { useParallax } from './hooks/useParallax.js';

const Platform = () => {
  const layer1 = useParallax(0.3, 'y');
  const layer2 = useParallax(0.6, 'y');
  
  return (
    <AnimationSystem variant="minimal">
      <ParallaxSection speed={0.5}>
        {/* Background layer */}
        <div 
          ref={layer2.ref}
          style={{
            position: 'absolute',
            transform: `translateY(${layer2.offset.y}px)`,
            opacity: 0.3
          }}
        >
          <FloatingElements variant="orbs" elements={3} />
        </div>
        
        {/* Content layer */}
        <div ref={layer1.ref} style={{ transform: `translateY(${layer1.offset.y}px)` }}>
          <h1 className="holographic">Platform Features</h1>
          <div className="glass-card energy-glow">
            <p>AI-powered streaming infrastructure</p>
          </div>
        </div>
      </ParallaxSection>
    </AnimationSystem>
  );
};
```

---

## Choosing the Right Variant

### **Full Variant** - Hero/Landing Pages
```jsx
<AnimationSystem variant="full">
  {/* Home page, main landing sections */}
</AnimationSystem>
```
**Includes:** Particles + Floating Elements + Grid + Ambient Glow

---

### **Minimal Variant** - Content Pages
```jsx
<AnimationSystem variant="minimal">
  {/* Blog posts, documentation, text-heavy pages */}
</AnimationSystem>
```
**Includes:** Background + Ambient Glow only

---

### **Particles-Only** - Specific Sections
```jsx
<AnimationSystem variant="particles-only">
  {/* Dashboard, data visualization sections */}
</AnimationSystem>
```
**Includes:** Particles + Background

---

### **Ambient-Only** - Subtle Enhancement
```jsx
<AnimationSystem variant="ambient-only">
  {/* Forms, modals, overlays */}
</AnimationSystem>
```
**Includes:** Floating Elements + Ambient Glow

---

## Common Patterns

### Pattern 1: Hero with Particles
```jsx
<AnimationSystem variant="particles-only" particleConfig={{ count: 60, interactive: true }}>
  <section style={{ minHeight: '100vh' }}>
    <h1 className="quantum-glow">Hero Title</h1>
  </section>
</AnimationSystem>
```

### Pattern 2: Card Grid with Stagger
```jsx
import { useStaggeredAnimation } from './hooks/useIntersectionAnimation.js';

const { ref, visibleItems } = useStaggeredAnimation(6, { staggerDelay: 100 });

<div ref={ref} style={{ display: 'grid', gap: '2rem' }}>
  {items.map((item, i) => (
    <div 
      className="glass-card premium-lift"
      style={{
        opacity: visibleItems.has(i) ? 1 : 0,
        transform: visibleItems.has(i) ? 'translateY(0)' : 'translateY(40px)',
        transition: 'all 0.6s ease'
      }}
    >
      {item}
    </div>
  ))}
</div>
```

### Pattern 3: Parallax Sections
```jsx
import ParallaxSection from './components/ParallaxSection.jsx';

<ParallaxSection speed={0.5} direction="vertical">
  <div className="float-element">
    Content moves at different speed
  </div>
</ParallaxSection>
```

### Pattern 4: Interactive 3D Cards
```jsx
import { useMouseParallax } from './hooks/useParallax.js';

const { ref, offset } = useMouseParallax(20);

<div 
  ref={ref}
  className="glass-card morph-card"
  style={{
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0) 
                rotateY(${offset.x * 0.1}deg) 
                rotateX(${-offset.y * 0.1}deg)`,
    transition: 'transform 0.3s ease',
    transformStyle: 'preserve-3d'
  }}
>
  Move mouse to interact
</div>
```

---

## Performance Tips

### 1. Use Appropriate Particle Counts
```jsx
// Mobile
<AnimationSystem particleConfig={{ count: 30 }}>

// Desktop
<AnimationSystem particleConfig={{ count: 50 }}>

// High-end
<AnimationSystem particleConfig={{ count: 80 }}>
```

### 2. Conditional Rendering
```jsx
const isMobile = window.innerWidth < 768;

<AnimationSystem 
  variant={isMobile ? 'minimal' : 'full'}
  enableParticles={!isMobile}
>
```

### 3. Lazy Load Animations
```jsx
import { useIntersectionAnimation } from './hooks/useIntersectionAnimation.js';

const { ref, isVisible } = useIntersectionAnimation({ threshold: 0.1 });

<section ref={ref}>
  {isVisible && <CarbonParticles count={40} />}
</section>
```

---

## Accessibility Considerations

### Reduced Motion Support (Automatic)
The system automatically respects `prefers-reduced-motion`:
```css
@media (prefers-reduced-motion: reduce) {
  /* All animations are disabled */
}
```

### Focus Management
```jsx
<button 
  className="energy-glow"
  style={{
    outline: '2px solid transparent',
    outlineOffset: '2px'
  }}
  onFocus={(e) => {
    e.target.style.outline = '2px solid #00eaaf';
  }}
>
  Accessible Button
</button>
```

---

## Troubleshooting

### Issue: Animations not smooth
**Solution:**
```jsx
// Add GPU acceleration class
<div className="gpu-accelerated">
  <AnimationSystem variant="full">
```

### Issue: Particles not visible
**Solution:**
```jsx
// Ensure parent has position
<div style={{ position: 'relative', minHeight: '100vh' }}>
  <AnimationSystem variant="particles-only">
```

### Issue: Too much animation
**Solution:**
```jsx
// Use minimal variant and selective classes
<AnimationSystem variant="minimal">
  <h1 className="fade-in-premium">Just fade-in</h1>
</AnimationSystem>
```

---

## Next Steps

1. **Try the Showcase**: Open `AnimationShowcase.jsx` to see all effects
2. **Read Full Docs**: Check `ANIMATION_SYSTEM.md` for complete API reference
3. **Experiment**: Mix and match effects to find your style
4. **Optimize**: Use browser DevTools Performance tab to check 60fps
5. **Deploy**: Build with `npm run build` for production optimization

---

**Ready to build stunning climate-tech experiences!** 🌱⚡
