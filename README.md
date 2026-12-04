# Tek Communication website

Source code for [tekcommunication.com](https://tekcommunication.com), the website of Tek Communication Sarl (Lubumbashi, RDC). Built with [Next.js](https://nextjs.org) and hosted on Netlify. Every push to `main` deploys the live site; every pull request gets a Netlify deploy preview.

## Pages

| URL | File |
| --- | --- |
| `/` | `src/app/page.js` |
| `/a-propos` | `src/app/a-propos/page.js` |
| `/services` | `src/app/services/page.js` |
| `/contact` | `src/app/contact/page.js` |
| `/mentions-legales` | `src/app/mentions-legales/page.js` (legal notice + privacy policy) |

Shared pieces: `src/app/layout.js` (site title, description, share preview), `src/components/` (menu, footer, contact form), `src/styles/tek.css` (styles). Images live in `public/images/`; keep photos under about 1920 px wide and 500 KB.

`sitemap.xml` and `robots.txt` are generated from `src/app/sitemap.js` and `src/app/robots.js`. Add any new page to the sitemap list. Security headers are set in `next.config.mjs`.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Contact form email

The form on `/contact` posts to `src/app/api/contact/route.js`, which sends the message through your mail host's SMTP server.
Set these in Netlify under **Site configuration > Environment variables**, then redeploy: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_RECIPIENT` (optional: `SMTP_FROM`, `SMTP_SECURE`). See `.env.example`.
