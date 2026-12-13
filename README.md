# Sherwood Floors website

Next.js 15 + React 19 + TypeScript, exported as a static site. There's no server, database or CMS.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000 (development, hot reload)

npm run build      # production build -> /out (static HTML/CSS/JS)
npm start          # serve /out locally at http://localhost:3000
```

Requires Node 18.18+ (built and tested on Node 24).

## Where things live

| What | Where |
| --- | --- |
| Business details (phone, email, Instagram, areas) | `src/data/site.ts` |
| Service page content (all 6 services) | `src/data/services.ts` |
| Photo catalogue, alt text, gallery categories | `src/data/images.ts` |
| Reviews (**placeholders, replace before launch**) | `src/data/testimonials.ts` |
| Pages | `src/app/**/page.tsx` |
| Reusable components | `src/components/` |
| All styling / design tokens | `src/app/globals.css` |

### Photos
The originals stay untouched in `/images/<category>/`. `scripts/optimize-images.mjs` runs automatically
before `dev` and `build`. It creates responsive WebP versions (480/800/1200 px) in `public/img/`, transparent
logo crops in `public/brand/`, the favicon/app icons and `public/og-image.jpg`.

To add a photo, put it in the right `/images` folder and add an entry in `src/data/images.ts`.
The Projects page groups photos by folder automatically (one gallery per folder, each photo shown once):
larger sets appear as an auto-playing carousel, sets of four or fewer as a collage. Any photo opens full screen.
Carousels pause on hover, focus and touch, stop when off-screen, and do not autoplay for visitors who prefer reduced motion.

## Configuration

**Environment variable** (copy `.env.example` to `.env.local`, or set it in your hosting dashboard):

- `NEXT_PUBLIC_SITE_URL` (optional): the site defaults to the live domain `https://sherwoodfloors.ie` for canonical
  URLs, the sitemap, Open Graph and structured data. Only set this to override it, e.g. for a staging copy.

**In `src/data/site.ts`:**

- `whatsapp.number` / `whatsapp.message`: every WhatsApp button uses these. They open
  `https://wa.me/353872338638` with the pre-filled quote message. That's the WhatsApp app on phones and
  WhatsApp Web/Desktop on computers.
- `google.reviewsUrl` / `google.writeReviewUrl`: paste the Google Business Profile links here. Until then,
  the "See our Google reviews" button stays hidden and "Leave a review" falls back to an email feedback link.

There's deliberately no contact form. Visitors contact the business by WhatsApp, phone or email.

## Reviews
`src/data/testimonials.ts` holds three **placeholder** cards. They're labelled on the page, use grey stars,
carry no Google mark and show no overall rating. Add genuine Google reviews with `placeholder: false`; gold
stars, the Google "G" and the average rating then appear automatically. Don't publish invented reviews.

## Deploying (GitHub Pages)
The live site (https://sherwoodfloors.ie) is hosted on GitHub Pages. Every push to `main` runs
`.github/workflows/deploy.yml`, which builds the site and publishes the `out/` folder.

One-time setup: in the GitHub repo, open **Settings → Pages → Build and deployment** and set the **Source** to
**GitHub Actions**. The custom domain stays `sherwoodfloors.ie` (also kept in `public/CNAME`).

Any other static host works too: build with `npm run build` and serve the `out` directory.

## Before launch checklist
- [ ] Add the Google review links (`site.google` in `src/data/site.ts`).
- [ ] Replace the placeholder reviews with genuine Google reviews (`src/data/testimonials.ts`).
- [ ] Submit `/sitemap.xml` in Google Search Console. Consider a Google Business Profile.

The previous "coming soon" page is kept as `coming-soon.html` for reference. It isn't part of the build.
