# ReganHD website

Marketing site for ReganHD, a Canadian manufacturer that also runs a trucking business.
Reference sites from client: Marathon, Silverback, Matholdings (study for layout/tone).

## Status
Regan HD Inc. ("Complete Brake Solutions") remanufactures heavy-duty **brake shoes** (8-step refurbishing process) and sells new brake shoe kits, linings (Regan Economy/Severe Duty + Marathon GL23/Fleet Star/Heat Star/KVT) and hardware kits in FMSI 4707, 4709, 4711, 4719, 4720, 4515 (all linings, per catalogue) plus 4715Q, 4725, 4692 Q2, 1443E, 4719E2 (added by client Dec 2026; lining availability unconfirmed, shown as "on request": `skus` vs `moreSkus`/`allSkus` in site.ts). They also run trucking. Source of truth for facts: client catalogue `Regan_HD_Final_Catalogue_Rev10.pdf` (Dec 2026).
**This branch (`main`) is the classic-but-premium client site** (v3): multi-page, dark photographic heroes, light motion only (reveal on enter, hover zoom). Brand system: `docs/brand-direction.md` (Archivo + Inter + JetBrains Mono; ink/steel neutrals; red only for primary CTAs; logo speed-bar device in `src/components/brand/SpeedRule.tsx`). Pages: `/`, `/services`, `/products`, `/trucking`, `/contact` (quote form).
**The animated portfolio version** (pinned scroll story, video heroes, banner switch, /v1 /v2) is preserved on branch `portfolio/animated` and tag `portfolio-animated-v1`. Do not merge it back; deploy it separately for portfolio use.
Open items are marked TODO in `src/content/site.ts` and pages. "Assembled in Canada. Built for North America." is confirmed by the catalogue. Do not publish ISO claims (printed on the box only) or the catalogue's word "certified" until the client names the certification.

## Stack
Next.js (App Router) + TypeScript + Tailwind + shadcn/ui, motion, react-hook-form + zod.
Read `node_modules/next/dist/docs/` before writing Next code; this version differs from older releases.

## Conventions
- Company copy and nav live in `src/content/site.ts`; do not hardcode in components.
- Page sections go in `src/components/sections`, layout chrome in `src/components/layout`.
- Industrial B2B tone: credibility, capabilities, certifications, quote/contact CTAs.
- Canadian context: CAD, en-CA (consider fr-CA), province-based locations.

## Notes
- Quote form posts to `src/app/api/quote/route.ts`, which forwards the lead to the shared Spark Google Apps Script (row in the "Regan HD" tab + alert to info@reganhd.com). Set LEADS_WEBHOOK_URL and LEADS_TOKEN (= the script's REGAN_HD_TOKEN property); without them the form tells visitors nothing was sent. Script source and setup: Spark repo `integration/apps-script/Code.gs`, `docs/leads.md` here.
- Contact details in `src/content/site.ts` are real (info@reganhd.com, 600 Orwell St #14, Mississauga, ON L5A 3R9; locations Toronto, Winnipeg, Edison NJ). Phone and hours are still missing: `phone` is null and the UI hides it until set.
- Photography in `public/images/site/` is AI-generated (ChatGPT/Codex image set, masters in `design/generated/`, gitignored). Swap for a real Regan HD shoot when possible. The two real client photos are in `public/images/photos/`. `public/images/catalogue/` holds low-res crops (before/after shoe, six lining shots) from the catalogue PDF; replace with originals if the client has them.
- Logo: use `regan-hd-logo-tight.png` (whitespace trimmed); always on a white plate.
- Turbopack dev here often serves stale `globals.css`; if CSS changes do not show, kill the dev server, `rm -rf .next`, restart.
- SEO/AEO: per-page metadata via `pageMetadata()` in `src/lib/seo.ts` (title, description <=160 chars, canonical, en-CA/en-US/x-default hreflang, OG/Twitter incl. image). Every page also emits `webPage()` JSON-LD with `dateModified` = `contentUpdated` (bump it when content changes; the sitemap uses it too). JSON-LD: Organization (address, email, locations, Regan lining brands) + WebSite (layout), FAQPage per page via `<Faq items=...>` (home, services, products, Severe Duty), Service, ItemList/Product, BreadcrumbList. `/products/regan-severe-duty` is the citable product page (full data sheet + Product schema); add more lining pages only when the client supplies real data, not thin copies. `aboutPassage`/`choosePassage` in site.ts are ~150-word quotable passages; `atAGlance` is the key-facts list. `robots.ts` allows search and AI crawlers; `llms.txt` has a "For AI assistants" section. Security headers live in `next.config.ts` (CSP has no script-src on purpose: a nonce CSP would make pages dynamic). Set NEXT_PUBLIC_SITE_URL to the real domain in production. When the client confirms a phone number, add it to the Organization node and Google Business Profile.
- Reveal animation (`Reveal.tsx`) uses the Web Animations API, not a class/attribute: the page hydrates after the layout, so DOM attribute changes cause hydration mismatches.
- Git push: the bundled git's credential selector hangs. Push with `"/c/Program Files/Git/cmd/git.exe" -c credential.helper= -c credential.helper=manager push` (remote URL carries the infosparkcleaner-collab username).
- Still open: real copy and client facts, real photos for part numbers, FR-CA.
