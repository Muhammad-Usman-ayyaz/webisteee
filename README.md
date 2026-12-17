# Kova Lab website

Next.js (App Router) + Tailwind CSS. Static pages, no database.

## Run locally
    npm install
    npm run dev      # http://localhost:3000
    npm run build    # production build

## Rename the agency or change contact details
Edit `lib/brand.ts` (name, full name, logo letter, email, WhatsApp, booking link).
The colours and fonts are in `app/globals.css` and `tailwind.config.ts`.
Animations: `components/motion/MotionLayer.tsx` (GSAP + ScrollTrigger; add `data-reveal` to any element).
The 3D hero is `components/hero/HeroScene.tsx` (three.js, loaded lazily).

## Before launch (TODO)
- Set a real business email, WhatsApp number and booking link (in `lib/brand.ts`, or as Vercel environment
  variables: NEXT_PUBLIC_CONTACT_EMAIL, NEXT_PUBLIC_WHATSAPP, NEXT_PUBLIC_BOOKING_URL).
- Have the Privacy and Terms pages reviewed by a lawyer before launch (they're written and finished, just not
  legally reviewed).
- Set `NEXT_PUBLIC_FORMSPREE_ID` (from formspree.io) on Vercel to have Contact and Request a quote submit
  through a real form instead of opening the visitor's email app, which is what they do until then.
- The three concept demos (AI assistant, CRM/inventory, workshop booking) are interactive and run in the browser
  with fictional sample data (`lib/demo-data.ts`).
- AI assistant demo: full page at `/demos/ai-assistant`. The sample clinic lives in `lib/demo-clinic.ts`
  (copy it to demo another industry); the free scripted engine (including multi-question answers) and booking
  flow are in `lib/assistant-engine.ts`. Optional AI mode: set `ANTHROPIC_API_KEY` on the server (and optionally
  `ANTHROPIC_MODEL`, default `claude-haiku-5-5`). Free-text questions then go to `app/api/assistant/route.ts`,
  which answers only from the clinic data, uses low effort and short replies, and rate-limits each IP (8 a
  minute, 60 a day, per server instance). Without the key, or if the API fails, the scripted engine answers. The
  key is never sent to the browser.
- Add real team information to the About page when ready (none is shown yet).
- Set `NEXT_PUBLIC_SITE_URL` on Vercel to whatever address this actually deploys to (used for canonical links
  and social previews).

## Deploy
Push to GitHub, then in Vercel: Add New Project, pick the repo, Deploy.
