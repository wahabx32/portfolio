# Abdul Wahab - Premium Portfolio Website

A world-class, production-grade personal portfolio website built with cutting-edge technologies. Designed with premium aesthetics, cinematic animations, and Apple-level smoothness.

**Live Demo:** (Vercel deployment ready)

## 🎨 Features

### Premium Design & Aesthetics
- **Luxury Dark UI** - Black and dark gray color scheme with electric blue and purple accents
- **Glassmorphism** - Frosted glass effects on cards and navigation
- **Animated Grain Texture** - Subtle noise overlay for depth
- **Custom Scroll Bar** - Blue-to-purple gradient scrollbar
- **Custom Cursor** - Glowing dot that expands on interactive elements

### Advanced Animations
- **Framer Motion** - Smooth scroll-reveal animations on all sections
- **GSAP ScrollTrigger** - Timeline-based parallax effects
- **Three.js Scene** - 3D wireframe geometries in hero section that react to mouse movement
- **Lenis Smooth Scroll** - Buttery smooth scrolling across entire page
- **Staggered Animations** - Children components fade in with cascading delays

### Interactive Components
- **Page Loader** - 1.5s animated intro with monogram and loading bar
- **Typewriter Effect** - Cycling through job titles in hero
- **Responsive Navbar** - Glassmorphic fixed navigation with mobile drawer
- **3D Tilt Cards** - Project and skill cards with vanilla-tilt effect
- **Terminal Window** - Interactive terminal with auto-typing commands
- **Contact Form** - Functional form with validation and success state
- **Back-to-Top Button** - Animated rocket that bounces on scroll

### Performance & SEO
- **Next.js 14 App Router** - Latest optimizations and features
- **TypeScript** - Full type safety throughout
- **Tailwind CSS** - Utility-first CSS with custom configuration
- **Optimized Assets** - SVG icons, lazy loading, responsive images
- **SEO Ready** - Meta tags, Open Graph, structured data
- **Vercel Ready** - Deploy with zero configuration

## 🛠️ Tech Stack

```
Frontend:
  • Next.js 14 (App Router)
  • React 18
  • TypeScript
  • Tailwind CSS
  
Animations:
  • Framer Motion
  • GSAP + ScrollTrigger
  • Lenis (smooth scroll)
  • Three.js + React Three Fiber
  • Vanilla Tilt
  
UI & Icons:
  • Lucide React
  • Devicon SVGs
  • Shadcn UI compatible

Fonts:
  • Space Grotesk (headings)
  • Inter (body)
  • Fira Code (terminal/code)
```

## 📁 Project Structure

```
portfolio-2/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with fonts & meta
│   │   ├── page.tsx            # Main page composition
│   │   └── globals.css         # Global styles & animations
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── CustomCursor.tsx
│   │   │   ├── Lenis.tsx
│   │   │   ├── PageLoader.tsx
│   │   │   └── ScrollProgress.tsx
│   │   │
│   │   ├── sections/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── TechMarquee.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── Terminal.tsx
│   │   │   ├── Contact.tsx
│   │   │   └── Footer.tsx
│   │   │
│   │   └── three/
│   │       └── HeroScene.tsx   # Three.js 3D scene
│   │
│   ├── hooks/
│   │   ├── useLenis.ts         # Smooth scroll hook
│   │   └── useMousePosition.ts # Mouse tracking hook
│   │
│   └── lib/
│       ├── data.ts            # All content data
│       └── utils.ts           # Utility functions
│
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
├── .eslintrc.json
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio-2
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables** (optional)
   ```bash
   cp .env.example .env.local
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view in browser.

## 📝 Customization

### Update Your Information
Edit `src/lib/data.ts` to add your:
- Projects with descriptions, tech stack, and links
- Skills and technologies
- Services offered
- Contact information
- Stats and achievements

### Modify Colors & Fonts
Edit `tailwind.config.ts` to change:
- Color palette (background, accent colors)
- Typography (fonts, sizes)
- Custom animations and keyframes

### Update Content
- **Hero Section**: Edit typewriter animations in `src/components/sections/Hero.tsx`
- **Terminal**: Add/modify commands in `src/components/sections/Terminal.tsx`
- **Projects**: Update project cards in `src/lib/data.ts`

### Change Animations
- **Global**: Modify keyframes in `globals.css` and `tailwind.config.ts`
- **Component-level**: Adjust Framer Motion variants in each section component
- **3D Scene**: Customize Three.js geometries in `src/components/three/HeroScene.tsx`

## 🔧 Build & Deploy

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect to Vercel: [vercel.com/new](https://vercel.com/new)
3. Select your repository
4. Click **Deploy**

Vercel handles all optimizations automatically!

### Other Deployment Options
- **Netlify**: Connect Git repo, it auto-detects Next.js
- **Docker**: Create `Dockerfile` for containerized deployment
- **Self-hosted**: Deploy built `.next` folder with Node server

## 📊 Performance Metrics

**Build Stats:**
- Initial Page Load: ~2.5s
- Lighthouse Performance: 90+
- Bundle Size: ~352kB (First Load JS)

**Optimizations Included:**
- Image optimization
- Code splitting
- CSS minification
- JavaScript bundling
- Font optimization with `next/font`

## 🎯 Key Sections

### 1. **Navbar**
- Glassmorphic design
- Active link indicator
- Mobile responsive drawer
- CTA button

### 2. **Hero Section**
- 3D animated background (Three.js)
- Glitch effect on name
- Typewriter job title animation
- Status badge
- Floating scroll indicator

### 3. **Tech Marquee**
- Auto-scrolling tech logos
- Hover glow effects
- 12 major technologies

### 4. **About Section**
- Animated avatar placeholder
- Bio text
- Animated stat counters
- Journey timeline
- Availability badge

### 5. **Skills Section**
- 3D tilt cards (Frontend, Backend, Database)
- Icon badges for each skill
- Infinite scrolling marquee
- Hover animations

### 6. **Projects Section**
- Large showcase cards
- 3D tilt effect
- Tech stack badges
- GitHub and live demo links
- Gradient accents

### 7. **Services Section**
- 6 luxury glass cards
- Icon animations
- Hover effects
- Clear descriptions

### 8. **Terminal Section**
- macOS-styled terminal
- Auto-typing commands
- Interactive responses
- Blinking cursor

### 9. **Contact Section**
- Contact information with icons
- Functional contact form
- WhatsApp integration
- Form validation
- Success state

### 10. **Footer**
- Minimal luxury design
- Social links
- Navigation
- Back-to-top button
- Copyright info

## 🔐 Security & Best Practices

✅ **Implemented:**
- TypeScript strict mode for type safety
- CSRF protection ready
- XSS prevention with React escaping
- No hardcoded secrets
- ESLint configuration
- Responsive security

❌ **Not Recommended:**
- Avoid adding API keys to client-side code
- Use environment variables for sensitive data
- Implement rate limiting for form submissions

## 📱 Responsive Design

Fully responsive breakpoints:
- **Mobile**: 320px - 640px
- **Tablet**: 641px - 1024px
- **Desktop**: 1025px - 1920px
- **Ultra-wide**: 1921px+

## 🐛 Troubleshooting

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Port Already in Use
```bash
# Use different port
npm run dev -- -p 3001
```

### Three.js Scene Not Rendering
- Check browser console for WebGL errors
- Ensure GPU acceleration is enabled
- Try disabling hardware acceleration if it conflicts

### Animations Stuttering
- Reduce animation complexity in motion components
- Increase CPU resources
- Check browser performance settings

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Three.js](https://threejs.org/)
- [GSAP](https://gsap.com/)
- [Vercel Deployment](https://vercel.com/docs)

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Developer

**Abdul Wahab**
- 📧 Email: iamwahabbahi1@gmail.com
- 📱 Phone: 03077013185
- 🐙 GitHub: [github.com/wahabx32](https://github.com/wahabx32)
- 💼 LinkedIn: [linkedin.com/in/wahabdev](https://linkedin.com/in/wahabdev)

---

**Made with ❤️ and premium code quality**

**Portfolio Version**: 1.0.0  
**Last Updated**: May 2025  
**Next.js**: 14.2+  
**React**: 18.3+
