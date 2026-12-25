# about_bam

Personal portfolio website built with Next.js, TypeScript, and three switchable UI themes.

## Tech Stack

- **Framework & Language:** Next.js `16.5.3` (App Router, Turbopack, `cacheComponents`, `partialPrefetching`), React `19.3.1`, TypeScript `5`
- **Styling & UI:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), CSS Modules (`*.module.css`), CSS custom properties for multi-theme switching
- **Animation & 3D:** GSAP `3.15.1` (`@gsap/react`, `ScrollTrigger`, `useGSAP`), Lenis `1.3.32`, Three.js `0.187.0`
- **Contact API & Security:** Resend API (`/api/contact`), Cloudflare Turnstile, DNS MX record validation (`node:dns/promises`), honeypot field, in-memory rate limiting, Origin check, security headers (`frontend/next.config.ts`)
- **Tooling & Deployment:** ESLint `10` (`eslint-config-next`), Git / GitHub, Vercel

## Themes

- **`draft1` (default):** Fresh Pastel vertical landing page with floating pill header and GSAP motion
- **`draft2`:** Playful horizontal parallax slide portfolio
- **`draft3`:** Minimal editorial multi-page layout (`/about`, `/skills`, `/experience`, `/contact`)

## Local Development

```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

Configure these in `frontend/.env.local` (and in Vercel Project Settings for production):

- `RESEND_API_KEY` — API key for sending emails via Resend
- `CONTACT_TO_EMAIL` — destination inbox for contact form submissions
- `CONTACT_FROM_EMAIL` — sender address (optional, defaults to Resend onboarding sender)
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` — Cloudflare Turnstile site key (optional; widget renders only when set)
- `TURNSTILE_SECRET_KEY` — Cloudflare Turnstile secret key (optional; server verification runs only when set)
