# omarhernandez-web

Personal brand website and web agency landing page for Omar Hernandez.

## Tech Stack

- **Astro 5** — Static site generation
- **React** — Interactive islands (client:load)
- **Tailwind CSS v4** — Styling
- **GSAP + ScrollTrigger** — Scroll animations
- **Framer Motion** — Micro-interactions
- **TypeScript** — Strict mode

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
  components/    # React (.tsx) and Astro (.astro) components
  layouts/       # Layout wrappers with SEO
  pages/         # Route pages
  styles/        # Global CSS with Tailwind v4
public/          # Static assets
```

## Sections

1. Hero — Cinematic intro with GSAP clip-path reveals
2. Value Proposition — Counter animations, asymmetric layout
3. Services — Three pricing tiers (Bento layout)
4. Process — 5-step timeline with staggered reveals
5. Portfolio — Parallax tilt cards, masonry grid
6. About — Split-screen personal section
7. Side Projects — Glassmorphism backlink cards
8. Contact — Form + WhatsApp/Email CTAs
9. Footer — Minimal with social links

## SEO

- Schema.org JSON-LD (Person + LocalBusiness)
- Sitemap via @astrojs/sitemap
- Open Graph + Twitter meta tags
- Canonical URL configuration

## Deployment

Static output — deploy to any static host (Netlify, Vercel, Cloudflare Pages).

```bash
npm run build
# Output in dist/
```

## License

All rights reserved. Omar Hernandez 2026.
