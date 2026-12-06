# Himanshu — Graphic Designer Portfolio

A contemporary dark editorial graphic designer portfolio built with **React + Vite + TypeScript + Tailwind CSS**, featuring **GSAP ScrollTrigger** scroll reveals, **Lenis** smooth scrolling, interactive **Three.js** orbital geometry, an auto-cycling **Hero Project Strip**, **13 real portfolio works**, and **Vercel + Web3Forms** deployment configuration.

## Sections
- **Minimalist Header & Hero**: Wide extended display typography (`Michroma` + `Plus Jakarta Sans`), signature lavender pill CTA (`Let's Talk`), software badges (`Ps`, `Ai`, `Fg`, `Cv`), **View Resume** PDF viewer ([Himanshu-Kori-Resume.pdf](public/Himanshu-Kori-Resume.pdf)), and an interactive auto-cycling 3-poster showcase.
- **Marquee Ticker**: Crisp `#`-separated infinite horizontal marquee.
- **Our Work & 13-Project Gallery**: Asymmetric editorial spotlight (distinct works from the Hero) plus a filterable 13-project gallery (`Product & Tech`, `Food & Lifestyle`, `Travel & Fashion`) with a split-view Case Study lightbox.
- **What I Offer (Bento Services)**: Capability tag cloud and dark hairline bento cards showcasing automotive, skincare, and fashion editorial designs.
- **About, Software Stack & Education**: Dedicated cards for Adobe Photoshop, Illustrator, Figma, and Canva Pro alongside Education (BCA — JMS Group of Institutions, Hapur; 10th & 12th — SSV Inter College, Hapur) and Craft & Skills tabs.
- **Contact & Footer**: Seamless Experience CTA centerpiece, copyable direct email, **Web3Forms**-integrated contact form, hover-highlighted `himanshu` wordmark, and copyright bar.

## Web3Forms Setup (Free Email Delivery)
1. Visit [web3forms.com](https://web3forms.com/), enter `himanshukori608@gmail.com`, and click **Create Access Key**.
2. Copy the Access Key sent to your email.
3. For local testing, create `.env.local` in the project root:
   ```env
   VITE_WEB3FORMS_ACCESS_KEY=your_access_key_here
   ```
4. For Vercel production, open **Vercel Project -> Settings -> Environment Variables**, add `VITE_WEB3FORMS_ACCESS_KEY` with your key, and redeploy.

## Local Development & Production Build
```bash
npm install
npm run dev
npm run build
npm run preview
```
