# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Dev server (Turbopack) on port 3000 — main site
                     # Tenant preview: $env:TENANT = 'turkmenistan'; npm run dev  (docs/tenants.md)
npm run build        # Production build (Turbopack)
npm run lint         # ESLint — must end with 0 errors
npm run lint:fix     # ESLint --fix; auto-applies the Tailwind arbitrary-value rule
npm run typecheck    # tsc --noEmit — fast verification; content JSONs are checked against section props
npm run format       # Prettier write over the whole repo — run before finishing (format:check to verify only)
npm run start:local  # Serve production build locally on port 8080
npm run compress     # Convert images to AVIF in place: npm run compress <dir>
npm run gen:map      # Regenerate docs/content-map.md from the code
npm run new-page     # Scaffold a static page: npm run new-page -- <slug>
```

There is no test suite. `npm start` runs `server.js` (iisnode entry for Azure) — not for local use.

## Agent quick paths — read this before exploring

- **`docs/content-map.md` is the map.** Every page with its sections and content keys, and every section component with its full props shape and a real content example. Use it instead of searching the codebase; regenerate with `npm run gen:map` after changing pages or sections.
- **Content edit or new page** → follow the step-by-step procedures in `docs/agent-workflows.md` (edit content on an existing page; build a new page from a Figma link, screenshot, or brief — scaffold with `npm run new-page -- <slug>`; build a tenant page by hand, since the scaffolder is main-site only).
- **Every content edit starts by resolving the tenant, then the locale — before opening a JSON.** All static content lives in per-page `content/<locale>.json` files, and **four sites** are built from this one repo: the main default TCA tenant plus `uzbekistan`, `turkmenistan`, `tajikistan` (which one renders is set by the `TENANT` env var — blank means the main tenant). The three country tenants share their page slugs and most of their copy, so **searching for a phrase returns a hit in all of them — a text match does not identify the file; the path prefix does.** Name the site in your reply before editing, ask when two readings are plausible, put the user's copy in the file whose language it actually is (`en` is the source of truth on main, `ru` on the country tenants), update both locale files together, and finish with `git status --short` to prove nothing leaked into another site. Full pre-flight: `docs/agent-workflows.md` → "Before any content edit".
- **Given a design or screenshot to build from → the image is the spec.** Read `docs/agent-workflows.md` → "Working from a design or screenshot" first. Content comes **100% from the image**, verbatim and complete: no trimming, no summarizing, no dropping list/card items, no rewording, no typo-fixing, no invented filler — unless the user asks for it. Spotted a problem? Flag it in your reply and build it as-is anyway. Design gets matched **exactly** — colors, gradients, shadows (every layer), sizes, spacing, radii, letter spacing, font weights, alignment — using arbitrary Tailwind values where the design's numbers aren't on the scale. "Close enough" is not done, and reusing a similar existing section never justifies approximating.
- **Styling** → Tailwind utility classes only. The page-rhythm system, design tokens, brand fonts, and every custom class are documented in `docs/styling.md` — read it before building or restyling a section (it also covers how to match a supplied design precisely).
- **Tenant work** (`uzbekistan`, `turkmenistan`, `tajikistan`) → `docs/tenants.md`: run pinned via the `TENANT` env var, and respect strict file isolation — a tenant task touches only `src/app/<tenant>/` + `messages/<tenant>/` + `public/<tenant>/`, never the main site or shared components.
- **Adding or swapping an image? Follow the procedure** → `docs/agent-workflows.md` → "Add or replace an image". In order: give it a **unique** descriptive lowercase name (a name collision silently replaces cached bytes — no error, two versions live), convert with `npm run compress` (fine to skip if it fails), upload to blob at `site-assets/<site>/<page>/` using a **write** SAS from the developer (the committed `CMS_SAS` is read-only), fall back to `public/<site>/<page>/` and flag it if there's no token, then put the **short path** in both locale JSONs — never a full URL, `resolveAssetUrl()` signs it. The container 409s on unsigned URLs, so a hand-written URL fails while looking correct.
- **Static assets state their owner** → images and GLBs are blob-hosted under `site-assets/<site>/<page>/`, referenced as `/site-assets/…`. `public/` now holds only form JSONs (`public/forms/<tenant>/`), per-tenant `models/{en,ru}.json`, and the shared root files (`footer-logo.avif`, `toyota-icon.avif`) — that root is shared surface, so flag a change there. `docs/tenants.md` → "Static assets".
- **All text content is rich text — render it as HTML** → every human-readable string reaching a section renders through `dangerouslySetInnerHTML`, whether it comes from a content JSON or is fetched at runtime (`src/lib/cms/`, `cms-data-context`) — never as a plain `{value}` child. Build new sections that way by default: it lets one section carry different emphasis, line breaks, and accent colors per page without growing new props. Four kinds of value stay plain strings (`alt`/`aria-label`/`title`/`placeholder` attributes, `*-meta.json`, URLs and ids, anything non-text). `docs/agent-workflows.md` → "Render text content as HTML".
- **SEO is part of "done" for every section and page** → `docs/seo.md`. This is a marketing site; heading hierarchy, alt text, semantic elements, LCP priority, and metadata carry real weight. Run its checklist before calling a section finished, and **fix any SEO flaw you come across in the code you're touching, in the same change** — don't defer it. Non-negotiable: **page metadata lives in `content/<locale>-meta.json`, never as a `meta` key inside `en.json`/`ru.json`** — tsc cannot catch that one, so it is on you.
- **Verify with `npm run typecheck`**, not `npm run build` — the `satisfies` pattern makes tsc catch wrong/missing content keys in seconds.
- **Finish every change with `npm run lint:fix` then `npm run format`.** `npm run lint` must end with **0 errors** — warnings are pre-existing and fine. Two Tailwind tools are wired in and both are meant to be used, not worked around:
  - **`tailwindcss/no-unnecessary-arbitrary-value` is an ESLint `error`.** An arbitrary value that sits exactly on the scale (`h-[4px]`, `min-w-32`, `top-px`) fails lint; `npm run lint:fix` rewrites it (`h-1`, `min-w-32`, `top-px`). Arbitrary values are still correct and expected whenever the design's number is **not** on the scale — the rule only flags exact equivalents, so `mt-[55px]` surviving is right, not an oversight. VS Code also applies this on save via `source.fixAll.eslint`.
  - **Class order is sorted by `prettier-plugin-tailwindcss`** (wired into `.prettierrc`), so `npm run format` owns class order. Never hand-sort classes.
  - **Never write a decimal bare value on `leading-`, `scale-` or `opacity-`.** Tailwind 4 only accepts integers there, so `scale-1.02` and `opacity-0.04` silently generate **no CSS at all** — and `leading-` decimals are worse, because a value that happens to be a multiple of `0.25` _does_ compile, against the **spacing** scale: `leading-0.75` renders `line-height: 3px`. The autofix produced these forms when it rewrote arbitrary values; they were all swept in Aug 2026. Write them like this instead:
    - line-height → **`leading-[120%]`** — the bracketed _percentage_, because a bracketed number (`leading-[1.2]`) is exactly what `lint:fix` collapses back into the broken `leading-1.2`
    - scale → **`scale-102`**, `scale-x-101`, `scale-y-130` (the native integer-percent scale)
    - opacity → **`opacity-4`**, `opacity-53`
- **Formatting is Prettier, applied with `npm run format`.** This repo formats with Prettier and we run `npm run format` (prettier `--write` across the whole repo) — that is the intended, approved workflow, not an accident. Run it as part of finishing any change that touched code, JSON, or markdown, and never hand-format to match Prettier's output. It may touch files outside your change (line endings, previously-unformatted files); that is expected and fine — do not revert those, and do not substitute `npx prettier --write <just my files>`. Use `npm run format:check` when you only need to verify.

## Content architecture — static pages, no page-builder CMS

The former CMS page builder is fully removed. Every main-site page is a static route under `src/app/[locale]/<page>/` that owns its content as JSON. Only collection data stays externally fed — news posts, social media, vehicle/model data — via the fetchers in `src/lib/cms/` and `src/contexts/cms-data-context.tsx`.

**Caching architecture (decided 2026-07-14):** the main tenant deliberately does NOT cache server-side. `src/app/[locale]/layout.tsx` exports `dynamic = 'force-dynamic'` and the collection fetchers use `cache: 'no-store'` — every origin request fetches fresh, correctly-localized data. Azure Front Door (via the `CDN-Cache-Control: max-age=1800` header in `next.config.ts`) is the only cache layer. Do not reintroduce `revalidate`/ISR: build-time prerendering once baked a wrong-language vehicles-API payload into `/en`, and ISR revalidation does not fire under Run From Package (read-only wwwroot; entries stay `x-nextjs-cache: HIT` indefinitely). Every side tenant except `uzbekistan-promo` runs the same `force-dynamic` + `no-store` shape.

### All text content is rich text — render it with `dangerouslySetInnerHTML`

Both content sources carry markup, so both render the same way. Fetched values (the fetchers in `src/lib/cms/`, anything off `src/contexts/cms-data-context.tsx`, any other API response) are authored in a rich-text editor and arrive full of `<p>`, `<strong>`, `<a>`, `<ul>`, inline styles. Static content JSON is authored by us and is allowed the same markup on purpose — it is how one section renders with different emphasis, line breaks, and accent colors on different pages instead of sprouting a new prop for every variation.

**Render every human-readable string as HTML: `<div className="paragraph" dangerouslySetInnerHTML={{ __html: model.description || '' }} />`, never as a plain `{value}` child**, which escapes the tags and prints them on the page. New sections are built this way from the start — text props are rich text by default.

Non-negotiable limits, because this pattern silently produces invalid HTML when it is over-applied:

- **These stay plain strings, always:** `alt`, `aria-label`, `title` and `placeholder` attributes (HTML in an attribute prints literally), everything in `<locale>-meta.json` (Google renders the raw tags in results), URLs / ids / slugs / React keys, and any non-text value.
- **Inside a heading, inline elements only** — `<span>`, `<strong>`, `<em>`, `<br>`. A `<p>`, `<div>` or `<ul>` inside `<h1>`/`<h2>`/`<h3>` is invalid markup and costs real SEO. The heading element itself is always a real heading tag, never a styled `div`.
- **Never regex-strip tags** to reuse a rich value as an `alt` or a meta description — author a separate plain-text key instead.
- **The section owns the base typography; the content owns the accents.** Classes in content JSON do work (Tailwind 4 scans the JSONs, arbitrary values and variants included), but a section whose sizing lives in its content is unmaintainable — put font size, weight, and layout on the wrapper, keep spans and marker classes for per-page emphasis.
- **Keep markup parallel across locales** — `en` and `ru` must carry the same tags, or one language ships unstyled.
- **Trusted authors only.** Content JSON and the first-party CMS are trusted; visitor-supplied text (form input, query params, `postMessage`) never reaches `__html`.

Precedent: `models-hero.tsx`, `models-interior.tsx`, `models-price-cards.tsx`, `section-heading.tsx`. Full rules: `docs/agent-workflows.md` → "Render text content as HTML".

### Static page conventions (reference: `src/app/[locale]/hev/`)

- One route directory per page, created by the scaffolder (`npm run new-page -- <slug>`):
  ```
  src/app/[locale]/<page>/
    page.tsx
    content/
      index.ts         ← barrel with the `satisfies` checks
      en.json          ← page content (props for the sections the page uses)
      ru.json
      en-meta.json     ← SEO only, conforms to the shared PageMeta type
      ru-meta.json
  ```
- Content and meta JSONs are statically imported — never fetched, never in `messages/`. `en` is the source of truth; other locales are typed against it so missing keys fail the build. The barrel exports the two separately:
  ```ts
  export const content = { en, ru } satisfies Record<string, typeof en>;
  export const meta = { en: enMeta, ru: ruMeta } satisfies Record<
    string,
    PageMeta
  >;
  ```
- **Metadata is its own file — never a `meta` key inside `en.json`/`ru.json`.** Content JSONs hold section props only; SEO copy lives in `<locale>-meta.json` and reaches `page.tsx` through the barrel's `meta` export. Inlining it type-checks fine and silently ships a page with no OG tags and the wrong canonical, so tsc will not catch it — it is a rule, not a preference. Applies to tenant pages too. Details: `docs/seo.md` → "Page metadata lives in its own JSON file".
- Content JSON keys are camelCase JS-style (`banner.pillButtons`, `imageAlt`). ALL content belongs in the JSON, including image paths and alt texts (localizable) — no hardcoded strings or default fallbacks in section components; required props + the `satisfies` check catch missing content at build time.
- SEO wiring is generated, not hand-written. Each page only does:
  ```ts
  export const generateMetadata = createPageMetadata('<page>', meta);
  ```
  The shared helper (`src/lib/create-page-metadata.ts`) emits localized title/description, `alternates.canonical` = `/${locale}/<slug>`, hreflang alternates, and OG/Twitter tags. Never use a static `metadata` export and never hand-roll `generateMetadata` — the locale layout sets `canonical: /${locale}`, which cascades and makes the page look like a duplicate of the homepage to search engines. Tenant pages use the counterpart helper `createTenantPageMetadata('<tenant>', meta)` (`src/lib/create-tenant-page-metadata.ts`), which skips canonical/hreflang because a tenant's origin is only known at request time. Metadata is only half of SEO; the markup the sections render is the other half — see `docs/seo.md`.
- The page registry is the `PAGES` list in `src/app/sitemap.ts` (the scaffolder appends to it). Note: `STATIC_PAGES` in `src/app/static-pages.ts` is a different mechanism (locale-prefix stripping in `src/proxy.ts` for non-localized pages) — do not reuse it for localized pages.
- `messages/` is only for shared chrome (nav, footer, common buttons, error pages) — never page content.

### Section conventions (`src/components/sections/`)

- Flat files grouped by category (`banners/glossy-banner.tsx`, `galleries/photo-grid.tsx`), semantic names only — numbered/style names (`content-7`, `style-5`) are forbidden. Category-internal helpers live in `<category>/components/`; cross-section helpers in `src/components/sections/components/` (e.g. `ActionButton` — discriminated-union props: `action="url"` + `url`, or `action="contactUs" | "testDrive" | "consultation"` + optional modal fields).
- Props are fully tailored per component: export a named `Props` type (e.g. `GlossyBannerProps`) extending `SectionBaseProps` from `src/types/section.ts`. The ONLY prop shared by all sections is `id` (the wrapper/anchor id), and it comes from the content JSON — each section object carries an `id` key (same value in every locale), never hardcoded in the page.
- Pages import sections directly (`<GlossyBanner {...t.banner} />` — `id` arrives via the spread) so tsc verifies content JSON against component props. There is no section router or dictionary — never build one.
- **Text props are rich text — render them with `dangerouslySetInnerHTML`, not as `{value}`.** A new section assumes its titles, subtitles, descriptions, list items and labels may carry markup, so the same section can be reused across pages with different emphasis and accent styling driven purely from the content JSON. Keep the surrounding element semantic (real heading tags, `<li>` for list items) and remember an element with `dangerouslySetInnerHTML` cannot also take JSX children. Attribute-bound props (`imageAlt`, `ariaLabel`) and anything in `<locale>-meta.json` stay plain strings. Full rules: `docs/agent-workflows.md` → "Render text content as HTML".
- **Banners never paint their own dark overlay — the page passes it in.** A banner is reused across pages and tenants, but the scrim a hero needs is a property of the _photo_: a shot that is bright where the title sits needs more darkening than one that is already dark there. So every banner takes `overlays?: ReactNode` (via `BannerOverlayProps` in `src/types/section.ts`) and renders `{overlays}` as the first child of its text container; the page composes the gradient `div`s and passes them:

  ```tsx
  const HERO_OVERLAYS = (
    <>
      <div className="absolute inset-x-0 top-0 -z-10 h-[60%] bg-linear-to-b from-black/65 to-transparent sm:hidden" />
      <div className="absolute inset-y-0 left-0 -z-10 hidden w-[80%] bg-linear-to-r from-black/55 to-transparent sm:block" />
    </>
  );
  // …
  <ServiceHero {...t.hero} overlays={HERO_OVERLAYS} />;
  ```

  It lives in `page.tsx`, **not** in the content JSON — it is presentation, not translatable copy, and duplicating it across `en.json`/`ru.json` only lets the two drift. `overlays` is optional and renders nothing when omitted, which is correct for pre-darkened photography — but that also means **nothing warns you when a scrim is missing**, so check the hero's text legibility on mobile _and_ desktop whenever you add a banner or swap its image. Each layer is absolutely positioned with `-z-10`, sized in % so it tracks the 16:9 frame, and mobile/desktop get their own layers (`sm:hidden` / `hidden sm:block`) rather than one compromise.

- **Every section must be mobile friendly.** Build and verify both mobile and desktop layouts (many sections have separate `*-mobile`/`*-desktop` helpers for this).
- **Every section must account for SEO** — correct heading level (one `<h1>` per page in the hero, `<h2>` for section titles via `SectionHeading`, `<h3>` for nested card titles; never a styled `<div>`), a real localized `alt` on every image, `<a>`/`<button>` instead of clickable `div`s, `priority` only on the page's LCP image, and a reserved aspect ratio on every media wrapper. Full checklist and the flaw-fixing protocol: `docs/seo.md`.
- Style with Tailwind 4 utilities applied inline on elements — that's the default for all styling, new and existing. Reuse an existing global class from the inventory in `docs/styling.md` only when it's an exact match; never add a new one as a shortcut for a repeated utility combo. Vertical rhythm comes from `main`'s flex gap, so sections never add their own outer margins. Per-section `.css` files only for keyframes/selectors utilities can't express — see `docs/styling.md` for the full policy on when a global class or per-section CSS file is actually warranted.
- Prefer reusing an existing section over building a new one — check `docs/content-map.md` first. When building against a supplied design, that preference holds only while the section can reproduce it exactly; a merely-similar section is not a match, so adapt it precisely or build a new one. A new section needs a one-line description in `scripts/content-map.notes.json`, then `npm run gen:map`.

### Forms — ADP boundary

Form sections only embed the form engine from the external ADP project (web components + structure JSONs under `public/`). Titles/descriptions/button labels around a form are normal content; the form fields and engine are read-only from this repo. A request that needs field or behavior changes is ADP-side work — flag it, don't attempt it here. Structure JSONs are tenant-scoped like every other static asset — `public/<tenant>/forms/<form>.json`, one copy per site (fields, dealer lists, and endpoints diverge per market); the current `public/forms/*.json` files predate that and are being migrated.

### Images and assets

- `next/image` optimization is disabled (`unoptimized: true`), and `CustomImage` renders with `width={0} height={0}` — so **every image/video/iframe wrapper must declare an aspect ratio** (`aspect-[w/h]` from the asset's real dimensions, responsive variants when the mobile/desktop crops differ, or `CustomImage`'s `aspectRatio` prop for content-driven ratios). This is a priority, not polish: without a reserved box the element has zero height until the asset loads and the whole page below it shifts. Details in `docs/styling.md` → "Reserving image space".
- Everything ships as AVIF: convert with `npm run compress <dir>` (writes `.avif` next to each jpg/png/webp source).
- **Images and 3D models are blob-hosted (Aug 2026) — content JSON stores a `/site-assets/…` path, never a full URL.** All 494 site images and GLBs live in the Azure `tca-website` container under `site-assets/`, mirroring the old `public/` tree: `/site-assets/main/<page>/x.avif` for the main site, `/site-assets/<tenant>/<page>/x.avif` for a tenant. **Write the short path in the content JSON and nothing else** — `resolveAssetUrl()` (`src/lib/asset-url.ts`) expands it to `<cdn>/tca-website<path><CMS_SAS>` at render time, so the SAS lives in exactly one place. **The container is not anonymously readable: an unsigned URL returns 409, not 404**, so a hand-written full URL that omits the SAS fails silently in review and loudly in production. The resolver is wired into the four components that render an asset src — `CustomImage`, `SpecIcon`, `DynamicImage`, `Car360Viewer`; a new component that takes a raw `src` must call it too. Adding an asset means uploading it to blob (needs a **write** SAS — ask the developer; the committed `CMS_SAS` is read-only) and referencing the new path.
- **`public/` now holds only what is not blob-hosted**, and it stays tenant-scoped: form structure JSONs at `public/forms/<tenant>/<form>.json`, the per-tenant `public/<tenant>/models/{en,ru}.json` data files, and the genuinely shared root files (`footer-logo.avif`, `toyota-icon.avif`, `placeholder.avif`, `promo-ribbon.avif`) — those carry shared-component blast radius, so flag a change there instead of editing in place. `public/forms/` is still nested the other way round (`forms/<tenant>/`) and moves only as a deliberate whole-folder task: moving **text-based** assets also requires extending the path-literal `PublicFormsStatic` rewrite in `web.config` and adding the `web.config` cache override to the new folder — without it those files get served by Node, dynamically gzipped as chunked, and Azure Front Door hangs on them in production only. Details: `docs/tenants.md` → "Static assets".
- Everything still ships as AVIF (`npm run compress <dir>`); the CMS-fed collections keep using their own `.../tca-website/Uploads/...` URLs, which arrive fully signed from the API and must not be run through `resolveAssetUrl`.

## Architecture

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, next-intl 4, Radix UI, Zustand.

### Multi-tenant routing

One deployment serves five sites, defined in `src/tenants/config.ts`: a default tenant on the main domain, one side tenant per country — `uzbekistan`, `turkmenistan`, `tajikistan` — and the temporary `uzbekistan-promo` landing. **Tenant ids are country names**, one tenant per country; each carries its own `domain` in the registry and is routed by that subdomain.

- `src/proxy.ts` (middleware) maps the request subdomain to a tenant, sets a `client-host` cookie, and rewrites URLs to `/<tenantId>/<locale>/...`; the default tenant falls through to next-intl routing.
- Each tenant has its own route tree: `src/app/uzbekistan/[locale]/`, `src/app/turkmenistan/[locale]/`, `src/app/tajikistan/[locale]/` (plus `src/app/uzbekistan-promo/[locale]/`). The default tenant lives at `src/app/[locale]/`.
- Tenant paths are blocked on the main domain via `TENANT_IDS`.
- Local preview, production routing, and per-tenant file-ownership rules: `docs/tenants.md`. The `TENANT` env var pins the whole server to one tenant and overrides subdomain detection, so a non-empty `TENANT` line in a local `.env` hides the main site until it's blanked out.
- **Any reusable component always lives in `src/components/`, never inside a tenant's own `components/` folder** (`src/app/<tenant>/components/` is thin composition only) — so it's shared across tenants instead of re-forked. See "Component creation rule" in `docs/tenants.md`.

### i18n

- next-intl config in `src/i18n/` (routing, request, navigation).
- Shared messages in `messages/` organized per tenant (`messages/uzbekistan/`, `messages/uzbekistan-promo/`, `messages/turkmenistan/`, `messages/tajikistan/`, plus root `en.json`/`ru.json`) — chrome only.
- Static pages co-locate their translations in the page directory (see conventions above).

## Deployment (Azure, Windows)

- Azure Pipelines (`azure-pipelines.yml`) → Azure App Service on Windows via iisnode: custom `server.js` + `web.config`. `output: 'standalone'` must stay disabled for Windows compatibility.
- CDN caching via Azure Front Door: `CDN-Cache-Control: public, max-age=1800` header set in `next.config.ts`; browsers still get Next.js defaults.
