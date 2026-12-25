# Sampath Mora

Personal website for [Sampath Mora](https://www.linkedin.com/in/smora/), Staff Software Engineer in Atlanta, GA.

Built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion. Designed for zero-config hosting on Vercel.

Production site: [https://sampathmora.vercel.app](https://sampathmora.vercel.app)

## Local setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful scripts:

```bash
npm run build
npm run lint
npx tsc --noEmit
```

## Deploy on Vercel

1. Import this repository in [Vercel](https://vercel.com/new).
2. Keep the default Next.js settings. No extra build configuration is required.
3. Optionally set `NEXT_PUBLIC_SITE_URL` to override the default production URL (`https://sampathmora.vercel.app`) used by metadata, Open Graph tags, `robots.txt`, and the sitemap.

Vercel will install dependencies, run `next build`, and serve the App Router site automatically.

## Content notes

- Profile details come from Sampath’s LinkedIn export and resume.
- Phone number is intentionally omitted from the public site.
- Project links point only to live or public URLs.
- `/card` is a phone-first digital business card with a QR code and vCard download. The vCard does not include a phone number.
