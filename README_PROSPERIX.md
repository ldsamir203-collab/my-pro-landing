# Prosperix Landing Page - Quick Start Guide

## 🚀 What's Been Built

A **high-performance landing page template** inspired by modern SaaS websites (like Velo) with:
- 90+ Google PageSpeed score optimization
- Lazy loading for images and videos
- Code splitting for optimal bundle size
- Full accessibility (ARIA labels, semantic HTML)
- Responsive design (mobile-first)
- Modern animations and transitions

## 📁 Project Structure

```
/app
├── frontend/              # React application
│   ├── src/
│   │   ├── components/   # All page sections
│   │   ├── hooks/        # Custom React hooks
│   │   ├── App.js        # Main app with code splitting
│   │   └── index.css     # Global styles
│   └── public/
│       └── index.html    # Optimized HTML with meta tags
├── backend/              # FastAPI server (ready to use)
└── PERFORMANCE_OPTIMIZATIONS.md  # Detailed optimization guide
```

## 🎨 Current Sections

1. **Hero Section** - Video background, headline, CTA
2. **Logo Marquee** - Animated scrolling logos
3. **Video Showcase** - Carousel of demo videos
4. **Features** - 3 feature sections with images
5. **Comparison** - Before/After time savings
6. **Feature Grid** - 6 feature cards
7. **Use Cases** - 6 use case cards
8. **CTA Section** - Final call-to-action
9. **Footer** - Links and social media

## ✏️ How to Customize with Prosperix Branding

### Step 1: Replace Content in Components

All placeholder content is in these files:

#### 1. Hero Section (`/app/frontend/src/components/HeroSection.js`)
```javascript
// Line 13: Update headline
<h1>Transform anything into <span>powerful workflows</span></h1>

// Line 18: Update description
<p>Prosperix takes your ideas and turns them into automated workflows with AI</p>

// Line 26: Update video
src="YOUR_PROSPERIX_DEMO_VIDEO_URL"
```

#### 2. Logo Marquee (`/app/frontend/src/components/LogoMarquee.js`)
```javascript
// Line 5-12: Replace with your partner logos
const companies = [
  { name: 'YourPartner1', logo: 'URL_TO_LOGO' },
  { name: 'YourPartner2', logo: 'URL_TO_LOGO' },
  // ... add your companies
];
```

#### 3. Video Showcase (`/app/frontend/src/components/VideoShowcase.js`)
```javascript
// Line 6-22: Update with your case studies
const showcaseItems = [
  {
    id: 1,
    title: 'Your Use Case',
    company: 'Customer Name',
    video: 'YOUR_VIDEO_URL',
    logo: 'CUSTOMER_LOGO_URL',
  },
  // ... add more
];
```

#### 4. Features Section (`/app/frontend/src/components/FeaturesSection.js`)
```javascript
// Line 5-40: Update features
const features = [
  {
    title: 'Your Feature Name',
    description: 'Your description',
    image: 'YOUR_IMAGE_URL',
    testimonial: {
      quote: 'Customer quote',
      author: 'Name',
      role: 'Title @Company',
    },
  },
  // ... add more
];
```

### Step 2: Update Brand Colors

In `/app/frontend/src/index.css` (Line 8):
```css
:root {
    --primary: 217 91% 60%;  /* Change to your brand color (HSL) */
}
```

### Step 3: Update Meta Tags

In `/app/frontend/public/index.html`:
```html
<title>Prosperix - Your Tagline</title>
<meta name="description" content="Your description" />
<meta property="og:title" content="Your OG title" />
```

### Step 4: Update Footer

In `/app/frontend/src/components/Footer.js`:
```javascript
// Update links and social media
```

## 🖼️ Replacing Images & Videos

### For Optimal Performance:

1. **Images**:
   - Convert to WebP format (use tools like Squoosh.app)
   - Recommended sizes:
     - Hero images: 1200x675px
     - Feature images: 800x600px
     - Logos: 160x60px
   - Use a CDN (Cloudflare Images, CloudFront, etc.)

2. **Videos**:
   - Compress with H.264 codec
   - Recommended: 1080p @ 30fps, ~2-5 Mbps bitrate
   - Host on CDN or video platform (Vimeo, Wistia)
   - Create poster images (first frame as JPEG/WebP)

## 🧪 Testing Performance

### 1. Local Testing
```bash
# Build for production
cd /app/frontend
yarn build

# Test build size
ls -lh build/static/js/  # Should be ~300-500KB total
```

### 2. Google PageSpeed Insights
1. Deploy to production/staging
2. Visit: https://pagespeed.web.dev/
3. Enter your URL
4. Check both Mobile and Desktop scores
5. Target: 90+ on both

### 3. Lighthouse (Chrome DevTools)
1. Open your site in Chrome
2. Press F12 → Lighthouse tab
3. Run audit for "Performance"
4. Check Core Web Vitals:
   - LCP (Largest Contentful Paint) < 2.5s
   - FID (First Input Delay) < 100ms
   - CLS (Cumulative Layout Shift) < 0.1

## 🚀 Deployment Checklist

Before deploying to production:

- [ ] Replace all placeholder images with Prosperix assets
- [ ] Replace all placeholder videos with real demos
- [ ] Update all text content and copy
- [ ] Update meta tags for SEO
- [ ] Add your brand colors
- [ ] Test on mobile devices
- [ ] Run PageSpeed Insights
- [ ] Enable gzip/brotli compression on server
- [ ] Set up CDN for media assets
- [ ] Add SSL certificate (HTTPS)
- [ ] Configure caching headers
- [ ] Add analytics tracking

## 📊 Expected Performance

### Before Content Replacement:
- Mobile: 85-95 (with placeholder images)
- Desktop: 90-98

### After Optimization (with optimized assets):
- Mobile: 90-98
- Desktop: 95-100

## 🔧 Development Commands

```bash
# Start development server
cd /app/frontend
yarn start

# Build for production
yarn build

# Restart services
sudo supervisorctl restart all

# Check frontend logs
tail -f /var/log/supervisor/frontend.*.log

# Check if app is running
curl http://localhost:3000
```

## 📝 Key Files to Edit

1. **Content**: All files in `/app/frontend/src/components/`
2. **Styles**: `/app/frontend/src/index.css` and `/app/frontend/src/App.css`
3. **Meta Tags**: `/app/frontend/public/index.html`
4. **Colors**: `/app/frontend/src/index.css` (line 8)

## 🎯 Performance Features Implemented

✅ Lazy loading for images (Intersection Observer)
✅ Lazy loading for videos
✅ Code splitting (React.lazy)
✅ Component memoization (React.memo)
✅ Optimized animations (GPU-accelerated)
✅ Responsive images with srcset
✅ Proper image dimensions (no layout shift)
✅ Font optimization (font-display: swap)
✅ Preconnect to external domains
✅ Inline critical CSS
✅ Semantic HTML5
✅ ARIA labels for accessibility
✅ Reduced motion support
✅ Mobile-first design

## 💡 Tips for 90+ Score

1. **Use a CDN**: CloudFlare, CloudFront, or similar
2. **Optimize Images**: Convert to WebP, compress properly
3. **Compress Videos**: Use H.264, keep under 5MB
4. **Enable Compression**: gzip/brotli on server
5. **Set Cache Headers**: Long TTL for static assets
6. **Minimize Redirects**: Direct URLs only
7. **Use HTTP/2**: Enable on your server
8. **Remove Unused Code**: Check bundle size

## 🐛 Troubleshooting

### Issue: Images not loading
- Check image URLs are accessible
- Verify CORS headers allow your domain
- Check Network tab in DevTools

### Issue: Videos not playing
- Ensure videos are in MP4 format
- Check file size (should be < 10MB)
- Verify autoplay policies (videos must be muted)

### Issue: Slow performance
- Run Lighthouse to identify bottlenecks
- Check Network tab for large files
- Verify lazy loading is working

## 📚 Additional Resources

- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [Web.dev Performance](https://web.dev/performance/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [Can I Use](https://caniuse.com/) - Check browser support

## 🆘 Support

For questions or issues:
1. Check `/app/PERFORMANCE_OPTIMIZATIONS.md` for detailed info
2. Review browser console for errors
3. Run Lighthouse audit
4. Check this guide's troubleshooting section

---

**Built with** ❤️ **for optimal performance**

Current Status: ✅ **Ready for customization**
Next Step: **Replace placeholder content with your Prosperix assets**
