# OXYGEN — Weddings - Films - Stories

Official portfolio, photography collections, cinema showcase, and enquiry platform for **OXYGEN Films** (directed by **Nithesh**), R.S. Puram, Coimbatore.

## Studio Details
- **Brand:** OXYGEN — Weddings - Films - Stories
- **Owner:** Nithesh
- **Address:** SKM Illam, 95/64, Ramangalam Rd, R.S. Puram, Coimbatore, Tamil Nadu 641002
- **Instagram:** [@oxygen_films_](https://www.instagram.com/oxygen_films_?lqvp=d28xNGF2dDZzeXUw)

## Tech Stack
- Vite + React 19 + TypeScript
- Tailwind CSS v4
- Framer Motion + Lucide React
- Vercel Serverless Function (`/api/enquiry`) supporting Resend or Brevo transactional emails

## Environment Variables
Copy `.env.example` to `.env` for local development, or configure these variables in Vercel Project Settings → Environment Variables:

| Variable | Description |
| --- | --- |
| `EMAIL_PROVIDER` | `resend` (default) or `brevo` |
| `EMAIL_API_KEY` | Transactional API key from Resend (`re_...`) or Brevo (`xkeysib-...`) |
| `FROM_EMAIL` | Verified sender email address (e.g. `OXYGEN Films <enquiries@yourdomain.com>`) |
| `OWNER_EMAIL` | Studio owner email address for new enquiry notifications |
| `VITE_OWNER_WHATSAPP_NUMBER` | Owner WhatsApp number with country code, digits only (e.g. `919876543210`) |

## Local Development & Build
```bash
npm install
npm run dev
npm run build
```

## Deploy to GitHub (`Oxygen-Films`) & Vercel
1. Push to GitHub:
```bash
git push -u origin main
```
2. Import `sundar-codes/Oxygen-Films` in [Vercel](https://vercel.com/new) (Framework Preset: **Vite**, Output Directory: `dist`) and configure the environment variables listed above so `/api/enquiry` and WhatsApp prefilled enquiries run in production.
