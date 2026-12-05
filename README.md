# Himanshu — Graphic Designer Portfolio

A contemporary graphic & visual designer portfolio built with **React + Vite + TypeScript + Tailwind CSS**, featuring **GSAP ScrollTrigger** animations, **Lenis** smooth scrolling, interactive **Three.js** accents, an auto-cycling **Hero Project Deck**, and **Vercel** deployment readiness.

## Highlights
- **Modern Floating Pill Navbar**: Live studio availability badge, scroll-spy active indicators, and quick Hire Me action.
- **Interactive Hero Project Showcase**: Replaces static portrait imagery with an auto-cycling, cursor-tilted showcase of Himanshu's real commercial poster & photo manipulation works (click any slide to inspect its case study).
- **Software & Skills Bento**: Dedicated showcase for **Adobe Photoshop (`Ps`)**, **Adobe Illustrator (`Ai`)**, **Figma (`Fg`)**, and **Canva Pro (`Cv`)**, alongside Education and Work Experience tabs.
- **Services with GSAP Hover Previews**: Real project previews tracking pointer motion across capabilities.
- **10 Real Portfolio Works**: Filterable showcase (`Product & Tech`, `Food & Lifestyle`, `Travel & Fashion`) with a split-view Case Study modal.
- **Contact Form & Vercel Serverless Function**: Ready for `POST /api/contact` (`api/contact.ts`) with optional Resend or webhook forwarding.

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Vercel Deployment
1. Push to GitHub and import in [vercel.com/new](https://vercel.com/new), or run `vercel` from the CLI (`vercel.json` handles build output `dist/`, immutable asset caching, and SPA rewrites while keeping `/api/*` active).
2. Configure optional environment variables in **Vercel Project Settings -> Environment Variables** (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_WEBHOOK_URL`, or `VITE_CONTACT_ENDPOINT`).
