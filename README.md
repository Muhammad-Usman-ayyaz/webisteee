# Larus Digital Solutions website

Next.js (App Router) + Tailwind CSS. Static pages, no database.

## Run locally
    npm install
    npm run dev      # http://localhost:3000
    npm run build    # production build

## Rename the agency or change contact details
Edit `lib/brand.ts` (name, full name, logo letter, email, WhatsApp, booking link).
The colours and fonts are in `app/globals.css` and `tailwind.config.ts`.

## Before launch (TODO)
- Set a real business email, WhatsApp number and booking link (in `lib/brand.ts`, or as Vercel environment
  variables: NEXT_PUBLIC_CONTACT_EMAIL, NEXT_PUBLIC_WHATSAPP, NEXT_PUBLIC_BOOKING_URL).
- Have the Privacy and Terms pages (drafts) reviewed by a lawyer.
- Confirm the wording about location on the About page.
- The forms open the visitor's email app. Replace with a real form service when ready.
- Build the three concept demos; the pages currently show labelled previews marked "In build".

## Deploy
Push to GitHub, then in Vercel: Add New Project, pick the repo, Deploy.
