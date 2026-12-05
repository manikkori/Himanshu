# Himanshu — Graphic Designer Portfolio

A modern graphic & visual designer portfolio built with **React + Vite + TypeScript + Tailwind CSS**, featuring **GSAP ScrollTrigger** animations, **Lenis** smooth scrolling, interactive **Three.js** accents, and production-ready **Vercel** deployment configuration.

## Sections
- **Landing / Hero**: Signature Figma selection badge, bold editorial typography, offset CTA button (`Get In Touch`), CV download (`public/Himanshu-Graphic-Designer-CV.pdf`), social links, and layered designer portrait with rotating scroll stamp.
- **Tilted Diagonal Marquee**: Dual-layer black & mint-green (`#00E08A`) ribbon powered by GSAP.
- **About & Education (`• Education | Skills | Work Experience`)**: Interactive tab switcher highlighting academic degrees, certifications, design tools, and studio experience.
- **Services**: Bordered capability rows with GSAP cursor/hover floating image previews.
- **Latest Projects**: Filterable horizontal showcase with floating navigation controls and interactive case-study modal.
- **Contact & Footer**: Dark high-contrast CTA banner with interactive Three.js background accent, copyable Figma-boxed email badge, validated contact form wired to `/api/contact`, and copyright footer.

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

## Deploying to Vercel
This repository is preconfigured for Vercel (`vercel.json`, `api/contact.ts`, `vite.config.ts`):

1. **Via Vercel CLI**:
   ```bash
   npm i -g vercel
   vercel
   ```
   Follow the prompts; Vercel detects Vite automatically via `vercel.json`.

2. **Via GitHub + Vercel Dashboard**:
   - Push this folder to a GitHub repository.
   - Import the project in [vercel.com/new](https://vercel.com/new).
   - Build Command: `npm run build` | Output Directory: `dist`.

3. **Optional Contact Email Delivery (Environment Variables)**:
   Add these variables in **Vercel Project Settings -> Environment Variables**:
   - `RESEND_API_KEY`: Your Resend API key to forward contact submissions straight to email.
   - `CONTACT_TO_EMAIL`: Recipient inbox (defaults to `himanshu.design@gmail.com`).
   - `CONTACT_WEBHOOK_URL`: Optional Slack/Discord webhook URL.
   - `VITE_CONTACT_ENDPOINT`: Optional external form endpoint (e.g., Formspree/Web3Forms) if you prefer a third-party form handler instead of `/api/contact`.
