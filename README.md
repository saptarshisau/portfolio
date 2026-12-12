# Saptarshi Sau, portfolio

Next.js 16 + Three.js + GSAP + Lenis.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build: `npm run build && npm start`.
Static export (for any static host): `STATIC_EXPORT=1 npm run build` (output in `out/`).

## Where things live

- `src/lib/data.ts`: all content (bio, stats, research, projects, skills, ratings, links). Edit this to update the site.
- `src/components/Galaxy.tsx`: the WebGL particle galaxy. It morphs between a spiral, sphere, helix, torus and starfield as you scroll; sections choose a shape with `data-stage`.
- `src/components/Site.tsx`: page layout and every GSAP / ScrollTrigger animation.
- `src/components/SkillSphere.tsx`: the draggable 3D skills sphere.
- `src/components/Cursor.tsx`: custom cursor.
- `src/app/globals.css`: all styling.
- `public/projects/`: project screenshots.

## Deploy

Push to GitHub and import the repo on Vercel, no settings needed.
