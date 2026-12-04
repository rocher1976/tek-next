# Tek Communication website

Source code for [tekcommunication.com](https://tekcommunication.com), the website of Tek Communication Sarl (Lubumbashi, RDC). Built with [Next.js](https://nextjs.org) and hosted on Netlify. Every push to `main` deploys the live site; every pull request gets a Netlify deploy preview.

## Pages

The site is in French (default) and English. A FR | EN switch in the menu goes to the same page in the other language.

| French | English | Shared layout |
| --- | --- | --- |
| `/` | `/en` | `src/views/HomeView.jsx` |
| `/a-propos` | `/en/about` | `src/views/AboutView.jsx` |
| `/services` | `/en/services` | `src/views/ServicesView.jsx` |
| `/contact` | `/en/contact` | `src/views/ContactView.jsx` |
| `/mentions-legales` | `/en/legal` | `src/views/LegalView.jsx` (legal notice + privacy policy) |

Where the text lives:

- Page texts: `src/i18n/pages/fr.jsx` and `src/i18n/pages/en.jsx`. Change both when you edit a page.
- Menu, footer and contact form texts: `src/i18n/ui.js`.
- Page addresses in each language: `src/i18n/routes.js`. A new page goes here in both languages, then gets a `page.js` under `src/app/(fr)/` and `src/app/(en)/en/`.

Each language has its own layout (`src/app/(fr)/layout.js`, `src/app/(en)/en/layout.js`) so the page declares the right language. `src/app/global-not-found.js` is the 404 page, in both languages. Other shared pieces: `src/components/` (menu, footer, contact form, page frame), `src/styles/tek.css` (styles). Images live in `public/images/`; keep photos under about 1920 px wide and 500 KB.

`sitemap.xml` and `robots.txt` are generated from `src/app/sitemap.js` and `src/app/robots.js`. The sitemap and each page's hreflang links come from `src/i18n/routes.js`. Security headers are set in `next.config.mjs`.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Contact form email

The form on `/contact` and `/en/contact` posts to `src/app/api/contact/route.js`, which sends the message through your mail host's SMTP server.
Set these in Netlify under **Site configuration > Environment variables**, then redeploy: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_RECIPIENT` (optional: `SMTP_FROM`, `SMTP_SECURE`). See `.env.example`.
