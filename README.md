# Larus Digital Solutions website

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
- Have the Privacy and Terms pages (drafts) reviewed by a lawyer.
- Confirm the wording about location on the About page.
- The forms open the visitor's email app. Replace with a real form service when ready.
- The three concept demos (AI assistant, CRM/inventory, workshop booking) are interactive and run in the browser
  with fictional sample data (`lib/demo-data.ts`). The AI demo uses scripted answers, not a live AI model.
- Add real team information to the About page when ready (none is shown yet).

## Deploy
Push to GitHub, then in Vercel: Add New Project, pick the repo, Deploy.
