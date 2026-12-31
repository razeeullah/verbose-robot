# All Comfort Limousine | Complete Next.js + Three.js redesign

Northlane-inspired redesign for All Comfort Limousine, built from the collected public business facts and original fleet imagery. **Next.js 16.5.2 App Router, React 19.3.1, Three.js 0.170.0.** The animated carousel uses native browser animation for lightweight first paint; the separate Three.js module loads only when the viewer approaches the viewport.

## Run locally

This archive contains both editable source and the built static export. Extract it, open the project folder containing `package.json`, and run:

Requires Node 20.9+ (tested with Node 24).

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Build & preview

```bash
cp .env.example .env.local
npm run build
npm run verify
npm run preview
```

Run `npm run build` first to create the `out/` static export, then `npm run preview` (requires Python 3). Open http://localhost:3000. The preview defaults to **noindex, nofollow** and robots disallows crawling, to prevent a prototype from competing with the existing business website.

## What is included
- Five real fleet-photo slides with individual car and headline transitions, keyboard/swipe controls and motion pause.
- Quick vehicle finder, dedicated 12-vehicle catalog, filters, price sorting, grid/list presentation, browser-local favorites and vehicle detail pages.
- Side-by-side comparison of up to 3 vehicles, comparing capacity, published rate and minimum hours; dedicated comparison of ride types.
- Standalone ride estimator supporting hourly and point-to-point inquiry modes.
- Four-step trip planner with itinerary, vehicle selection, contact details and request preview. Preselected vehicle/hourly settings pass between routes.
- Dedicated corporate travel experience, FAQ, service directory, redesigned company and gallery pages, contact information and a request draft. Official Instagram Reels link: https://www.instagram.com/allcomfortlimo_/reels/ (reels were not accessible for inspection; no media downloaded or embedded).
- An hourly trip estimator with rate, requested and billable hours, published vehicle minimums, and base estimate before taxes, tolls or gratuity. No payment or booking is submitted by the estimator.
- Existing live reservation and booking destinations. Quote review prepares a mail draft and does not confirm a reservation.
- 53 unique main SEO routes in the sitemap, including 28 independently pre-rendered service URLs matching the current public menu, fleet, about, gallery, contact, cities, and a blog directory of 98 indexed titles. 80 direct article URLs were resolved; the rest link to the existing archive pages. Original article content is not copied or replaced.
- Searchable service directory and 12 destination links.
- Original site fleet images optimized as WebP and served locally. The generated concept city/cabin visuals are illustrative. Verify logo and photo usage rights before public delivery.
- Actual Three.js procedural Escalade model and photo panorama viewer; GPU/WebGL support required for geometry rotation. Browser fallback verified, full GPU rendering not verified in the cloud browser.

## SEO & launch safeguards
- Server Components and static generation provide page content and primary H1 in initial HTML. Each service route has a unique metadata title, description, absolute canonical URL, breadcrumb and Service schema.
- Sitewide LocalBusiness schema uses public contact information. No invented review ratings, fake testimonials or guaranteed rank claims.
- Static sitemap and robots route. The source is set to the existing business's canonical URL by default. Page descriptions are original summaries of the verified service data; they are not substitutes for a full client-approved copy migration.
- Before production: verify all service content/rates, confirm the production hostname and hosting owner, and approve logo/photos. Preserve the existing booking/reservation endpoints and individual WordPress blog URLs, either by routing those paths to their existing application or explicitly migrating them. Preserve legacy URL inventory, redirects, structured data, analytics and Google Search Console. Do not redirect every old URL to the homepage. Test a fictional booking through preview only, then arrange an authorized dispatch-delivery test separately.
- To produce **indexable production output**, only after the above checks:
  ```bash
  NEXT_PUBLIC_SITE_INDEXABLE=true NEXT_PUBLIC_SITE_URL=https://allcomfortlimo.com npm run build
  npm run verify
  ```
  Do not deploy the preview export as the final production website. The existing live website has not been changed by this project.
- Performance work: WebP assets, lazy fleet media, code-split client modules and deferred GPU renderer, reduced-motion support, static route output. Actual field Core Web Vitals and rankings depend on hosting, network, device and final content; no guaranteed scores.

## Project map
- `app/page.jsx`: homepage route and metadata
- `components/HomeMarkup.jsx`: server-rendered homepage
- `components/HomeInteractions.jsx` and `components/runtime/`: client behavior and the real Three.js viewer
- `app/[slug]/page.jsx`: statically generated original service and core URLs
- `app/cars/`: dedicated fleet and twelve vehicle pages
- `app/ride-estimator/`, `app/trip-planner/`, `app/compare/`, `app/ride-options/`, `app/faq/`, `app/services/`: dedicated reference-inspired experiences
- `lib/fleet-data.json`, `lib/vehicles.js`: actual published fleet facts and estimator calculation
- `components/SiteHeader.jsx`, `components/SiteFooter.jsx`: shared responsive navigation
- `app/category/blog/page.jsx`: existing blog inventory directory
- `lib/site-data.json`: source inventory and citations
- `public/images/`: optimized local imagery
- `app/sitemap.js`, `app/robots.js`, `lib/seo.js`: SEO and indexing
- `scripts/verify-export.mjs`: offline verification of generated main routes


## Premium system (locked)

- One token set in `app/system.css`: obsidian, ivory, stone, deep green and muted champagne gold (`#c9a45c`). Do not add new colours section by section.
- Fonts load through `next/font` in `app/layout.jsx`: Cormorant Garamond for display headings, Montserrat for body and controls. No external Google Fonts stylesheet.
- Motion stays in every section (reveals, parallax, card tilt, marquee) with reduced-motion support. No preloader and no custom cursor: premium means fast first paint and calm interaction.
- Analytics is prepared but off. Set `NEXT_PUBLIC_GA_ID` only when the owner supplies a GA4 measurement ID.

## Owner inputs still required before launch

- Real fleet and chauffeur photos, plus interior photos per vehicle, with usage rights confirmed.
- Google Business Profile link, numeric rating and named reviews before any review count is shown again.
- Licence and insurance detail for the trust section and schema.
- Passenger capacity for white stretch limousine, Rolls-Royce Ghost and wedding cars.
- Minimum hours for the nine vehicles that do not list one, plus taxes, tolls, gratuity and cancellation terms in final wording.
- Confirmation for Miami, Chicago and other listed cities, or removal of those markets.
- Production hostname approval, blog URL migration or routing, and the indexable build flag only after those checks.
