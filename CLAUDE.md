# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static marketing site for **Biodestinos**, a Colombian nature-travel agency, built with **Astro** + **Tailwind CSS v4**. It is a from-scratch redesign of the agency's existing Systeme.io site (`biodestinotravel.systeme.io`), reproducing its real content (copy, itineraries, pricing, FAQ) with a new visual design. All photography is represented by labeled placeholder boxes (see `PlaceholderImage.astro`) until the client supplies real photos.

The WhatsApp number, email, and social links in `src/consts.ts` are the client's real values carried over from the old site — treat them as live contact info, not test data.

## Commands

- `npm run dev` — start the dev server (http://localhost:4321)
- `npm run build` — type-checks content collections and builds to `dist/`
- `npm run preview` — serve the production build locally
- `npx astro check` — run Astro/TypeScript diagnostics (not wired into `build`, run it explicitly)
- `astro dev --background` — start the dev server in the background; manage it with `astro dev stop` / `astro dev status` / `astro dev logs`

There is no test suite or linter configured.

## Architecture

**Destinations are data, not hand-written pages.** Every place Biodestinos offers a trip to (Bahía Málaga, Leticia, Bahía Solano, Nuquí, Guajira Alta, Riohacha, Mocoa/Putumayo) is one Markdown entry in `src/content/destinations/`, validated by the Zod schema in `src/content.config.ts`. The schema supports two shapes via `ctaType`:

- `"detail"` — a fully fleshed-out destination (subtitle, itinerary, suitability lists, included/excluded, pricing tiers, FAQ). Currently only `bahia-malaga.md` and `leticia.md` have this content, scraped from the live site.
- `"whatsapp-waitlist"` — a teaser-only destination (title/teaser/hero label + a prefilled WhatsApp message). Used for destinations the original site hasn't built full pages for yet.

`src/pages/destinos/[slug].astro` is the single template for all destinations; it reads `getStaticPaths()` from the collection and conditionally renders sections based on which optional fields are present (so the teaser and full-detail cases share one file instead of two page templates).

`src/pages/experiencias.astro` groups the same collection by `region` (`pacifico` / `amazonas` / `caribe`) and hands the groups to `RegionTabs.astro`, which renders the tab buttons + panels and a small inline `<script>` (plain JS, no framework) that toggles panel visibility and `aria-selected` on click. The Home page's "destinos destacados" grid pulls from the same collection filtered by `featuredOnHome: true`.

**Placeholder images are a component, not files.** `PlaceholderImage.astro` renders a labeled gradient box (`label`, `aspect`, `variant` props) instead of an `<img>`. When real photography arrives, swap this component's usage for real `<Image>`/`<img>` tags rather than trying to "fill in" placeholder assets.

**Styling** uses Tailwind v4's CSS-based config: the palette (`forest`/`water`/`sand`/`ink` color scales) and fonts are defined via `@theme` in `src/styles/global.css`, not a `tailwind.config.*` file — there isn't one. Headings use `--font-display` (Fraunces), body text uses `--font-sans` (Work Sans), loaded via Google Fonts `<link>` tags in `src/layouts/Layout.astro`.

**Shared contact/nav data** lives in `src/consts.ts` (`WHATSAPP_NUMBER`, `whatsappLink()` helper, `NAV_LINKS`, `REGION_LABELS`, social links, RNT number). Use `whatsappLink(message)` rather than hand-building `wa.me` URLs so the number stays in one place.

## Content model notes

- The FAQ page (`src/pages/preguntas-frecuentes.astro`) and each detail destination's own FAQ are separate, real content sets copied from the live site — not placeholders.
- `src/pages/legal.astro` is explicitly marked in-page as reference/placeholder legal text pending real legal review; don't treat it as final copy.
- `src/pages/aprende.astro` has a `placeholderDownloadUrl` constant standing in for the real Google Drive links to the educational PDFs.
