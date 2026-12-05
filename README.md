# Abdelrahman Ibrahim — Portfolio

Bilingual personal portfolio for a Flutter and software developer based in Cairo. The project uses Next.js App Router, TypeScript, React, CSS, Geist, IBM Plex Sans Arabic, Lucide, and Zod. Public pages are prerendered. The contact endpoint runs on the server.

## Run locally

Use Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The root URL redirects to English. Arabic lives at `/ar`, and its language control preserves the current page.

## Verify

```sh
npm run lint
npm run typecheck
npm run build
```

With the local server running and Chrome installed, run `node scripts/verify.mjs`. Set `VERIFY_URL` to the exact local origin if using a different port. Set `SCREENSHOT_DIR` to save screenshots. The contact smoke test expects delivery credentials to be absent, so it can validate the configuration response without sending email.

## Deploy

Deploy to a Next.js host with server functions, such as Vercel, or run `npm ci && npm run build && npm start` behind an HTTPS reverse proxy. Set environment variables before building and restart or redeploy when they change. The sitemap, canonical URLs, social metadata, same-origin contact validation, and search-engine indexing use `SITE_URL`.

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Production HTTPS origin, such as https://your-domain.example |
| `RESEND_API_KEY` | Server-only key authorized to send email |
| `CONTACT_FROM` | Sender on a domain verified by Resend |
| `CONTACT_TO` | Recipient address for project inquiries |
| `CONTACT_IP_HEADER` | Optional trusted client IP header supplied and overwritten by your ingress |

Copy `.env.example` to `.env.local` for local configuration. Without a mail configuration the contact page provides a direct email link and disables form submission. The endpoint uses server-side validation, same-origin checks, a honeypot, a body limit, and instance-local throttling. On a multi-instance host, configure a shared rate limit at the ingress for a consistent limit across instances. No inquiry database is required.

## GitHub Pages

Run `npm run build:pages` to generate the static site in `out/`. The defaults target `https://3bdelrahman-ibrahim.github.io/Portfolio/`. Set `SITE_URL` to the hosting origin and `NEXT_PUBLIC_BASE_PATH` to the repository path if the destination changes. Publish the **contents of `out/`**, including `.nojekyll`, from the root of the Pages publishing branch. The contact page provides direct email on GitHub Pages. For the server-backed inquiry form, use the standard Next.js deployment described above.

## Google Search

English and Arabic pages publish canonical URLs, reciprocal language links, localized metadata, and a shared structured identity. For Google Search Console, use the URL-prefix property `https://3bdelrahman-ibrahim.github.io/Portfolio/`. After verification, submit `https://3bdelrahman-ibrahim.github.io/Portfolio/sitemap.xml`. Set `GOOGLE_SITE_VERIFICATION` at build time when using HTML meta tag verification.

## Update content

- Edit `src/data/site.ts` for biography, availability, CV, social links, services, skills, experience, and testimonials. Set an absent social link to an empty string. Add testimonials only after checking their text and publication permission.
- Edit `src/data/projects.ts` to add entries with a stable slug and English and Arabic copy. Add project artwork under `public/images/<slug>/`. Use verified store URLs and provide enough evidence to support the publication status. Set `published` to true to include the entry in public pages and the sitemap. `featured` controls homepage placement, and `displayOrder` controls sorting.
- Fill in optional case study fields as evidence becomes available. The layout suppresses empty galleries and sections. Update `categories` for new filters.
- Edit localized interface strings alongside their components. To add a locale, extend `Locale`, `locales`, `isLocale`, the localized content and interface copy, and the direction, language switcher, font, and metadata mappings.

## Asset and publication notes

The portrait uses the developer’s supplied color photo. The CV comes from the developer’s [existing public portfolio](https://3bdelrahman-ibrahim.github.io/Portfolio/). Android icons and screenshots come from the [Salam Space](https://play.google.com/store/apps/details?id=com.arab.salamspace) and [Drive Now](https://play.google.com/store/apps/details?id=com.drivenow.app) listings. The project screenshots are stored as WebP files and rendered in device frames and in a full-image gallery. Fahs Elriadah and TranaQar use icons and screenshots from local project folders. FoodDash uses local design exports. RaqiFoods and MouLink use cover artwork from the older portfolio checkout. FoodDash and MouLink are labeled as prototypes. Store links for Fahs Elriadah and RaqiFoods are omitted because current availability could not be verified. Unlisted inventory entries remain drafts. The two supplied App Store IDs returned no lookup results for Egypt, Saudi Arabia, or the US. WhatsApp, Mostaql, and testimonials are awaiting publishable details. The LinkedIn link comes from the developer’s public GitHub profile.

The local social marks come from [Simple Icons](https://github.com/simple-icons/simple-icons) and the [Iconify Logos collection](https://icon-sets.iconify.design/logos/google-gmail/).

## Implementation verification

- ESLint, TypeScript, and the Next.js production build passed.
- Chromium verified all 30 localized pages and 48 layout checks across the home page, a project case study, and contact at eight widths from 320px to 1920px. It also checked the keyboard menu, filters, screenshot navigation, locale and theme persistence, contact API validation, and public assets.
- An earlier local production English homepage audit scored 100 in each Lighthouse category tested: performance, accessibility, best practices, and SEO. The mobile audit measured a 0.9 s largest contentful paint. It used a local test canonical origin. Deployed results depend on hosting, network, and device conditions.
- Contact email delivery requires deployment credentials. The local tests exercised invalid requests, cross-origin rejection, spam handling, and the response for missing credentials.
