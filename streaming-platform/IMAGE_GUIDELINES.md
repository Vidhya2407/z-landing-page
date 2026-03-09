# Image Usage Guidelines

## ✅ Approved Image Sources

All images used in this project MUST come from the following royalty-free, commercial-use platforms:

### Primary Sources
1. **Unsplash** - https://unsplash.com
   - License: Unsplash License (free for commercial use)
   - No attribution required (but recommended)
   - Already configured in `next.config.js`

2. **Pexels** - https://www.pexels.com
   - License: Pexels License (free for commercial use)
   - No attribution required
   - Already configured in `next.config.js`

3. **Pixabay** - https://pixabay.com
   - License: Pixabay License (free for commercial use)
   - No attribution required
   - Already configured in `next.config.js`

## 🚫 Prohibited Content

**DO NOT USE:**
- Copyrighted branded content without explicit rights
- Stock photos from paid services without proper license
- Screenshots from other streaming platforms
- Recognizable logos or trademarks
- Celebrity photos or paparazzi images
- Content with unclear licensing

## 📋 Implementation Checklist

When adding new images:

- [ ] Verify source is Unsplash, Pexels, or Pixabay
- [ ] Check license allows commercial use
- [ ] Use web-optimized URLs (w=800, q=80 parameters)
- [ ] Add image metadata to `lib/images/unsplash.ts`
- [ ] Include photographer credit in metadata
- [ ] Use Next.js Image component with proper `sizes` attribute
- [ ] Test image loads on localhost
- [ ] Verify domain is whitelisted in `next.config.js`

## 🎨 Content Type Recommendations

### Music Content
- Abstract colorful gradients
- Musical instruments (no branded equipment)
- Studio setups (generic)
- Waveform visualizations
- Vinyl records, headphones

### Sports Content
- Generic sports action shots
- Stadium/arena exteriors
- Athletic equipment (no branded gear)
- Running tracks, courts
- Crowds (no recognizable faces in focus)

### Gaming Content
- Gaming setups (remove visible logos in editing)
- RGB keyboard/mouse close-ups
- Controller close-ups (generic)
- Abstract tech backgrounds
- Esports arenas

### Movies/Video Content
- Cinema interiors
- Film reels
- Popcorn and snacks
- Abstract video production equipment
- Dark theaters with lights

### Climate/Sustainability Content
- Nature landscapes
- Green energy (solar panels, wind turbines)
- Abstract environmental concepts
- Earth from space (NASA images are public domain)
- Sustainable living

### Abstract/Hero Backgrounds
- Gradient blurs
- Light trails
- Aurora borealis
- Space photography
- Geometric patterns
- Water/liquid effects

## ⚡ Performance Optimization

All images MUST be optimized:

```tsx
<Image
  src="https://images.unsplash.com/photo-ID?w=800&q=80"
  alt="Descriptive alt text"
  fill
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  className="object-cover"
  unoptimized={false} // Use Next.js optimization
/>
```

### URL Parameters
- `w=800` - Max width for cards
- `w=1600` - Max width for hero images
- `q=80` - Quality (80% is optimal for web)
- `fit=crop` - Crop to aspect ratio
- `auto=format` - Auto WebP/AVIF when supported

## 🏷️ Attribution

While not legally required, we provide attribution:
- Footer includes "Images by Unsplash photographers"
- Individual credits stored in `lib/images/unsplash.ts`
- Link to Unsplash License in footer

## 📝 Example: Adding New Image

```typescript
// In lib/images/unsplash.ts
export const contentImages = {
  newCategory: [
    {
      url: 'https://images.unsplash.com/photo-1234567890?w=800&q=80',
      credit: 'Brief description',
      photographer: 'Photographer Name',
      photographerUrl: 'https://unsplash.com/@username'
    }
  ]
};
```

## 🔍 How to Find Images

1. Go to [Unsplash](https://unsplash.com)
2. Search for generic terms (avoid brand names)
3. Select high-quality, abstract images
4. Copy photo URL
5. Add parameters: `?w=800&q=80`
6. Test in localhost before committing

## ⚖️ Legal Compliance

- ✅ All images commercial-use licensed
- ✅ No attribution legally required
- ✅ Courtesy attribution provided
- ✅ No branded content
- ✅ No recognizable people in focus
- ✅ Abstract/generic visuals prioritized
- ✅ Performance optimized
- ✅ Proper Next.js Image configuration

## 📚 Resources

- [Unsplash License Terms](https://unsplash.com/license)
- [Pexels License](https://www.pexels.com/license/)
- [Pixabay License](https://pixabay.com/service/license/)
- [Next.js Image Optimization](https://nextjs.org/docs/app/api-reference/components/image)

---

**Last Updated**: 2026-02-20  
**Maintained By**: Development Team  
**Review Frequency**: Quarterly
