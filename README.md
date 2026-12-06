# Himanshu — Graphic Designer Portfolio

A contemporary dark editorial graphic designer portfolio built with **React + Vite + TypeScript + Tailwind CSS**, featuring **GSAP ScrollTrigger** scroll reveals, **Lenis** smooth scrolling, interactive **Three.js** orbital geometry, an auto-cycling **Hero Project Strip**, and **Vercel** deployment configuration.

## Sections
- **Minimalist Header & Hero**: Wide extended display typography (`Michroma` + `Plus Jakarta Sans`), signature lavender pill CTA (`Let's Talk`), software badges (`Ps`, `Ai`, `Fg`, `Cv`), downloadable CV, and an interactive auto-cycling showcase of Himanshu's real commercial artworks.
- **Marquee Ticker**: Crisp `#`-separated infinite horizontal marquee.
- **Our Work & 10-Project Gallery**: Asymmetric editorial spotlight plus a filterable 10-project showcase (`Product & Tech`, `Food & Lifestyle`, `Travel & Fashion`) with a split-view Case Study lightbox.
- **What I Offer (Bento Services)**: Capability tag cloud and dark hairline bento cards linking directly to the project brief form.
- **About, Software Stack & Education**: Dedicated cards for Adobe Photoshop, Illustrator, Figma, and Canva Pro alongside interactive Education, Craft & Skills, and Work Experience tabs.
- **Contact & Footer**: Seamless Experience CTA centerpiece, copyable direct email, validated contact form wired to `/api/contact`, watermark footer, and copyright bar.

## Local Development & Production Build
```bash
npm install
npm run dev
npm run build
npm run preview
```

## Vercel Deployment
Preconfigured with [vercel.json](vercel.json), [vite.config.ts](vite.config.ts), and [api/contact.ts](api/contact.ts). Push to GitHub and import into Vercel, or run `vercel` from the CLI. Optional environment variables for email/webhook delivery are documented in [.env.example](.env.example).
