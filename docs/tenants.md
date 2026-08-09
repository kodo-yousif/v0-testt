# Running the project and working with tenants

One deployment serves **four main sites** — the default Toyota Central Asia tenant and one side tenant per country (`uzbekistan`, `turkmenistan`, `tajikistan`) — plus `uzbekistan-promo`, the promo landing `uzbekistan` served before its full site was built, parked on its own origin until that site goes live and deleted with it. Which site the server renders is decided by the `TENANT` env var: **blank or unset renders the main default tenant**, any other value pins the server to that tenant id. This guide covers how to run each one locally and — critically — **which files belong to which tenant**, so work on one tenant never leaks into another.

**Tenant ids are country names.** Each side tenant is named after its country and served from the matching subdomain — no abbreviations, and one tenant per country. `uzbekistan-promo` is the one exception and a temporary one; adding a permanent site means adding a country, not a second variant of an existing one.

## Running the project

- `npm run dev` → main site at `http://localhost:3000` (redirects to `/en`).
- **Pin the server to a tenant** with the `TENANT` env var (read per-request by `src/proxy.ts`, so the whole server becomes that tenant):
  - PowerShell: `$env:TENANT = 'uzbekistan'; npm run dev`
  - bash: `TENANT=uzbekistan npm run dev`
  - Back to the main site: unset it (`Remove-Item Env:\TENANT`) or use a fresh terminal.
- **Gotcha:** `.env.example` ships an empty `TENANT=` line, but a non-empty `TENANT` in your own `.env` / `.env.local` silently pins the whole dev server to that tenant — every host serves it, the main site is unreachable, and it overrides subdomain detection. Check that line first when the site you get isn't the site you expected; blank it out for main-site work. A `TENANT` naming a tenant that isn't in the registry 404s rather than falling back to the main site, so a typo fails loudly.
- Prod-like check: `npm run build` once, then start with the env var set (`$env:TENANT = 'turkmenistan'; npm run start:local`). `TENANT` is evaluated at request time, so one build can serve any tenant.
- In production: the main site lives on the www domain, and **every side tenant is routed by its own subdomain** — `uzbekistan.toyota-centralasia.com`, `uzbekistan-promo.toyota-centralasia.com`, `turkmenistan.toyota-centralasia.com`, `tajikistan.toyota-centralasia.com`. A deployment pinned with `TENANT` still works and takes precedence over host detection.

## The tenants

| Tenant           | Site                      | Domain                                    | Locales (default first) | Route tree                           | Where its content lives                                                                                                           |
| ---------------- | ------------------------- | ----------------------------------------- | ----------------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| (main)           | Toyota Central Asia       | `www.toyota-centralasia.com`              | en, ru                  | `src/app/[locale]/`                  | Per-page `content/*.json` (see `docs/content-map.md`) + chrome in root `messages/en.json`, `messages/ru.json`                     |
| uzbekistan       | Toyota Uzbekistan         | `uzbekistan.toyota-centralasia.com`       | ru, en                  | `src/app/uzbekistan/[locale]/`       | Per-page `content/{ru,en}.json` + `{ru,en}-meta.json` — same JSON pattern as main pages; chrome in `messages/uzbekistan/*.json`   |
| uzbekistan-promo | Toyota Uzbekistan (promo) | `uzbekistan-promo.toyota-centralasia.com` | ru                      | `src/app/uzbekistan-promo/[locale]/` | `content/ru.json` + `ru-meta.json` in its route dir — temporary, delete with the tenant                                           |
| turkmenistan     | Toyota Turkmenistan       | `turkmenistan.toyota-centralasia.com`     | ru, en                  | `src/app/turkmenistan/[locale]/`     | Per-page `content/{ru,en}.json` + `{ru,en}-meta.json` — same JSON pattern as main pages; chrome in `messages/turkmenistan/*.json` |
| tajikistan       | Toyota Tajikistan         | `tajikistan.toyota-centralasia.com`       | ru, en                  | `src/app/tajikistan/[locale]/`       | Per-page `content/{ru,en}.json` + `{ru,en}-meta.json` — same JSON pattern as main pages; chrome in `messages/tajikistan/*.json`   |

Tenant registry: `src/tenants/config.ts` — id, display name, locales, and **domain**, all in one place. Routing: `src/proxy.ts` resolves a request to a tenant via `TENANT` env → host match against each tenant's `domain` (`getTenantByHost`) → main site. Tenant paths are blocked on the main domain, and `src/app/sitemap.ts` / `src/app/robots.ts` read the same registry so a tenant advertises only its own URLs.

### Region (`regionId` / `regionName`)

Each side tenant maps to one ADP region, carried on its `TenantConfig` entry:

| Tenant           | `regionId` | `regionName` |
| ---------------- | ---------- | ------------ |
| (main)           | —          | —            |
| uzbekistan       | `yde5d`    | Uzbekistan   |
| uzbekistan-promo | `yde5d`    | Uzbekistan   |
| turkmenistan     | `NPY2p`    | Turkmenistan |
| tajikistan       | `mpAZd`    | Tajikistan   |

**Both are optional** — the main tenant spans every market and has no single region, so narrow before use (`if (!regionId) return`) rather than asserting with `!`.

- **Server components** read it straight off the registry — no plumbing, no props: `const { regionId, regionName } = getTenantById('tajikistan')!;`
- **Client components** use `useTenant()` from `src/contexts/tenant-context.tsx`. Each tenant layout passes its region to `SiteLayout` as `regionId` / `regionName` props, and `SiteLayout` mounts `TenantProvider` beside `EnvProvider`. The two layouts that don't go through `SiteLayout` — the main site and `uzbekistan-promo` — mount `TenantProvider` themselves, so the hook is safe in any component on any site.

Note this is **not** wired to the ADP forms. `regionId` is still hardcoded inside the form structure JSONs (`public/forms/tajikistan/test-drive.json` sets it in both `data.extraPayload.regionId` and the `branchApi` query string), and those files are fetched by the ADP engine, not rendered by React — a context value does not reach them.

**Adding a tenant** is one entry in `TENANTS` (with its domain and region), a route tree at `src/app/<id>/[locale]/`, its messages or content JSONs, an entry in `TENANT_MESSAGES` + `DEFAULT_LOCALE` in `src/i18n/tenant-messages.ts`, an entry in `TENANT_SITEMAPS` in `src/app/sitemap.ts`, the id in `RESERVED` in `scripts/new-page.mjs` and the tenant loop in `scripts/gen-content-map.mjs`, plus any new locale in `ALL_LOCALES` (`src/lib/configs.ts`) and `OG_LOCALES` (`src/lib/create-tenant-page-metadata.ts`). Nothing in `web.config` or `server.js` is tenant-aware — subdomain routing is entirely middleware-side.

## Isolation rules — the blast radius

**A task scoped to one tenant may only change that tenant's files.** Editing the `uzbekistan` tenant must not touch the main site, and vice versa.

- Tenant-owned (safe for tenant work): `src/app/<tenant>/**` (its route tree and `components/`, e.g. `src/app/turkmenistan/components/`, `src/app/tajikistan/components/`), `messages/<tenant>/**`, its blob images under `site-assets/<tenant>/**`, and its remaining `public/` files (`public/forms/<tenant>/**`, `public/<tenant>/models/*.json`) — see "Static assets" below.
- Main-site-owned (off-limits during tenant work): `src/app/[locale]/**`, root `messages/en.json` / `messages/ru.json`, the `PAGES` list in `src/app/sitemap.ts`, `docs/content-map.md`.
- **Shared — a change here affects more than one tenant; stop and flag it before editing:** files at the **root of `public/`** (assets every site renders, e.g. the footer logo), `src/app/globals.css` (the single stylesheet imported by every tenant layout — theme tokens, utility classes, and animations live here for all of them; each tenant's own tiny slice of unique tokens/overrides is namespaced by tenant id and scoped with `html[data-tenant='<id>']` in a dedicated section near the bottom of the file, see `docs/styling.md`), `src/components/**` (the `uzbekistan-promo` tenant renders the shared `PromoHero` and `ModelPromo` sections — the content map marks tenant usage as `tenant:<id>`), `src/contexts/`, `src/lib/`, `src/fonts/`, `src/i18n/`, `src/types/`, `src/proxy.ts`, `src/tenants/config.ts`, root `src/app/layout.tsx`, `next.config.ts`, `package.json`.
- Every tenant's `<html>` gets `data-tenant="<id>"` (set directly in `src/app/uzbekistan-promo/[locale]/layout.tsx`, or via the `tenantId` prop on the shared `SiteLayout` used by `uzbekistan`/`turkmenistan`/`tajikistan`) — that's what lets `src/app/globals.css` scope a tenant-only rule without leaking onto the others.

## Static assets — images live in blob, everything else declares its tenant

**Images and 3D models are blob-hosted (Aug 2026).** All 494 of them live in the Azure `tca-website` container under `site-assets/`, mirroring the old `public/` tree, and are addressed by a short path in content JSON:

```
blob: tca-website/site-assets/
  main/<page>/…             ← main site only (src/app/[locale]/**)
  uzbekistan/<page>/…
  uzbekistan-promo/<page>/…
  turkmenistan/<page>/…
  tajikistan/<page>/…

public/
  forms/<tenant>/…          ← form structure JSONs (still nested the other way round)
  <tenant>/models/*.json    ← per-tenant model data files
  <root files>              ← genuinely shared: rendered by every site
```

- **Content JSON stores the short path, never a full URL:** `"image": "/site-assets/tajikistan/about/hero-desktop.avif"`. `resolveAssetUrl()` in `src/lib/asset-url.ts` expands it to `<cdn>/tca-website<path><CMS_SAS>` at render time, so the SAS sits in exactly one place (`BLOB_ASSETS_BASE_URL` + `CMS_SAS` in `src/lib/configs.ts`) instead of being baked into ~500 JSON values.
- **The container is not anonymously readable.** An unsigned blob URL returns **409**, not 404 — so a hand-written full URL missing the SAS looks plausible in review and fails everywhere. Always write the `/site-assets/…` form and let the resolver sign it.
- **The resolver is wired into the four components that render an asset src** — `CustomImage`, `SpecIcon`, `DynamicImage`, `Car360Viewer` (both `src` and `poster`). A new component that accepts a raw `src` from content must call `resolveAssetUrl()` too, or its images 404. It is a no-op on anything that isn't a `/site-assets/` path, so calling it unconditionally is safe.
- **Adding an image needs a write SAS.** The committed `CMS_SAS` is read-only (`sp=rl`); uploading requires a write token (`sp=racwlf`) — ask the developer, it is not kept in the repo. Upload to `site-assets/<site>/<page>/`, then reference the new path.
- **Tenant ownership still applies** — `/site-assets/<tenant>/…` is that tenant's blast radius, `/site-assets/main/…` is the main site's, and a tenant task must not touch another site's prefix.
- **CMS-fed collections are different.** News, vehicles and model imagery arrive from the API as fully signed `.../tca-website/Uploads/...` URLs. Those are already absolute — never run them through `resolveAssetUrl`.

**What is left in `public/`:** form structure JSONs (`public/forms/<tenant>/<form>.json`), the per-tenant `public/<tenant>/models/{en,ru}.json` data files, and the shared root files (`footer-logo.avif`, `toyota-icon.avif`, `placeholder.avif`, `promo-ribbon.avif`). The root of `public/` is **shared surface** — those files are referenced from shared components in `src/components/`, so replacing or deleting one changes every site: stop and flag it instead of editing in place.

- **`public/forms/` is still off-convention** — nested `forms/<tenant>/` instead of `<tenant>/forms/` — and moves as one deliberate task, never opportunistically. A folder moves as a whole, together with every reference to it, or the site 404s its own assets in production. The move is gated on the infrastructure change below, which is why it was left out of both Aug 2026 migrations.
- **A move of text-based assets is an infrastructure change, not just path edits.** The `PublicFormsStatic` rewrite in the root `web.config` is path-literal (`^forms/(.*)` → `public/forms/{R:1}`), and so is the 5-minute cache override in `public/forms/web.config`. Both have to be extended to the new paths (`^(main|uzbekistan|turkmenistan|tajikistan)/forms/(.*)` → `public/{R:1}/forms/{R:2}`, plus a `web.config` in each new `forms/` folder). This is not cosmetic: Azure App Service locks `httpCompression` at server level, so a compressible asset served by **Node** (JSON, CSS, SVG) is dynamically gzipped as chunked with no `Content-Length`, and **Azure Front Door hangs on it** — that rewrite rule exists to keep IIS serving those files statically. It works in dev and locally and only fails in production, so verify a moved form JSON against the deployed site. Binary assets (AVIF, GLB) aren't compressed and don't need a rule.

**One routing caveat for any new `public/<tenant>/…` path:** the middleware matcher in `src/proxy.ts` excludes anything containing a dot (`'/((?!api|trpc|_vercel|.*\\..*).*)'`), so files with an extension bypass tenant detection and the tenant-path block entirely — which is why `/tajikistan/x.avif` resolves to the file and not to `not-found`. An **extensionless** file under `public/<tenant>/` would be caught: on the main domain the tenant-path block rewrites it to `/not-found`, and on a tenant domain it gets a locale prefix redirect. Always ship static assets with their extension.

## Component creation rule: shared components live in `src/components/`

A tenant's `src/app/<tenant>/components/` folder (e.g. `footer-content.tsx`, `tajikistan-footer.tsx`) is for **thin composition only** — it wires shared components together with that tenant's content, translations, and nav items. It must never grow a parallel reimplementation of UI that already exists in `src/components/`.

- **Before editing an existing shared component in `src/components/`, search across every tenant's route tree first** (main + `uzbekistan`/`turkmenistan`/`tajikistan`, and `docs/content-map.md` for section usage) to see how many places actually import it.
  - **Used in only one place:** safe to edit directly.
  - **Used in more than one place, and the requested change is scoped to a single tenant:** do not edit the shared component in place — that would leak the change onto every other consumer. First check whether the existing optional-prop pattern below fits (the difference is small and worth parameterizing for everyone); if not, clone the component into a new one and customize the clone for that tenant, so the original keeps serving its other callers unchanged.
- **Any new reusable piece of UI** (a nav element, dropdown, menu, footer block, button, etc.) is created in `src/components/` — never inside a tenant's own `components/` folder, even if only one tenant needs it today. Other tenants (and the main site) can then reuse it instead of re-forking it later.
- **A tenant that needs slightly different behavior extends the shared component with an optional prop**, it does not copy the component and fork it. Follow the existing pattern in `src/components/navigation/`: `NavigationLogo` takes an optional `children` override (default Toyota icon vs. a tenant wordmark), `MobileMenu` / `WebLanguageDropdown` / `LanguageSelector` take optional `items` / `locales` overrides (default TCA mega-menu + locale set vs. a tenant's flat link list and locales). New tenant-specific needs should be added as another optional prop on the shared component, not a duplicate file.
- If you find tenant-specific logic that was duplicated instead of hoisted (e.g. a one-off wordmark component, a copy-pasted dropdown), that's a bug — consolidate it into the shared component behind an optional prop rather than extending the duplicate.
- This mirrors the sections rule in `docs/agent-workflows.md` ("Build a new page" → only if no existing section fits, create it in `src/components/sections/...`) — the same principle applies to nav/footer/chrome components, not just page sections. Note `src/app/sitemap.ts` also contains the per-tenant sitemap branch (`TENANT_SITEMAPS`).
- **Finish-line check:** before wrapping up tenant work, run `git status --short` — every modified file must be under that tenant's own paths. Anything outside them means the change leaked; revert or flag it.
- The reverse holds too: main-site tasks (content edits, new pages) never touch `src/app/uzbekistan|uzbekistan-promo|turkmenistan|tajikistan/` or `messages/uzbekistan|uzbekistan-promo|turkmenistan|tajikistan/`.

## Editing tenant content

**Resolve the tenant and the locale before opening any content JSON** — the full pre-flight is in `docs/agent-workflows.md` → "Before any content edit". The short version:

- **uzbekistan / turkmenistan / tajikistan:** these use the main-site static-page pattern — per-page `content/<locale>.json` under the tenant's route tree, with the same rules (camelCase keys, stable `id`s, all text and alt in the JSON, images as AVIF). The tenant's **default** locale is the source of truth (`ru` for all three), and the other locale files are typed against it in `content/index.ts`.
- **The three country tenants share their page slugs and most of their copy** — they were seeded from one tenant, so `about`, `dealers`, `financing`, `legal-information`, `models`, `promotions`, `service`, `support` and the homepage exist in all three with near-identical text. Searching for a phrase returns a hit in every one of them: **check the path prefix before editing, and never treat "the string matched" as having found the right file.** The same applies in reverse — a fix that is genuinely wrong on all three is three edits in three trees, not one.
- **Both locale files change together.** A value updated in `ru.json` and not in `en.json` ships a page that differs by language; tsc only catches a missing key, not a stale or untranslated one. Put the user's copy in the file whose language it is actually written in, and write a real translation into the other.
- Chrome (nav labels, footer, not-found) lives in `messages/<tenant>/<locale>.json`. Keep keys identical across that tenant's locale files; translate values properly, never copy English/Russian across.
- Verify: `npm run typecheck`, `git status --short` (every path must carry that tenant's prefix), then run the dev server pinned to that tenant and check the pages at both mobile and desktop widths.

## Tenant page metadata

Tenant pages follow the same rule as main-site pages: **SEO metadata lives in `content/<locale>-meta.json`, never as a `meta` key inside the content JSON.** The barrel exports both, and `page.tsx` is one line:

```ts
// content/index.ts
export const content = { ru, en } satisfies Record<string, typeof ru>;
export const meta = { ru: ruMeta, en: enMeta } satisfies Record<
  string,
  PageMeta
>;

// page.tsx
export const generateMetadata = createTenantPageMetadata('tajikistan', meta);
```

`createTenantPageMetadata` (`src/lib/create-tenant-page-metadata.ts`) is the tenant counterpart of `createPageMetadata`. Use it, not the main-site helper and not a hand-written `generateMetadata`:

- It emits **no** canonical or hreflang — a tenant's origin is pinned at request time by `TENANT`, so `createPageMetadata` would stamp a main-domain URL onto a tenant page.
- It keeps `title` a plain string so the tenant layout's `%s | <Tenant name>` template applies — so a meta title is the page part only ("Promotions"), never "Promotions | Toyota Tajikistan".
- OG `siteName` comes from the tenant's `name` in `src/tenants/config.ts`, so a new tenant needs no helper change.

Full rationale and the per-page checklist: `docs/seo.md` → "Page metadata lives in its own JSON file".
