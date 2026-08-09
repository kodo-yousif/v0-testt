# TCA Website

The Toyota Central Asia website. Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4 + next-intl, deployed to Azure App Service (Windows/iisnode).

**One codebase serves five sites** — the main TCA site plus a tenant per country — in two languages each.

---

## For AI agents — read this before you touch anything

**Start with [`CLAUDE.md`](CLAUDE.md).** It is the authoritative instruction file for this repo: build commands, architecture, conventions, and the rules that override default behavior. Everything below is a summary pointing back at it.

Then read the doc that matches your task. **Do not explore the codebase to learn its structure** — it is already written down, and searching for a phrase is actively misleading here (see the tenant warning below).

| Doc                                                  | Read it when                                                                                                                                               |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`docs/content-map.md`](docs/content-map.md)         | **Always — this is the map.** Every page with its sections and content keys, every section component with its full props shape and a real content example. |
| [`docs/agent-workflows.md`](docs/agent-workflows.md) | Step-by-step procedures: edit content, build a page, build a tenant page, **add or replace an image**, render rich text.                                   |
| [`docs/tenants.md`](docs/tenants.md)                 | Anything touching a country site: routing, file-ownership boundaries, static assets.                                                                       |
| [`docs/styling.md`](docs/styling.md)                 | Building or restyling a section: page rhythm, design tokens, brand fonts, aspect ratios.                                                                   |
| [`docs/seo.md`](docs/seo.md)                         | Every section and page — SEO is part of "done", not a follow-up.                                                                                           |

Regenerate the map with `npm run gen:map` after changing pages or sections.

### Use your skills

Check the skills available in your session and invoke the one that fits rather than improvising an equivalent — for example `/code-review` before handing work back. This repo ships no skills of its own; the ones you see come from the user or plugin level, so the list varies per session. Never guess a skill name that isn't listed.

### The three ways agents get this repo wrong

1. **Editing the wrong site.** The three country tenants were seeded from one copy, so they share page slugs and most of their copy. **Grepping a headline returns a hit in every tenant — a text match does not identify the file, the path prefix does.** Resolve the tenant _before_ opening a JSON, name it in your reply, and finish with `git status --short` to prove nothing leaked into another site.
2. **Treating text as plain strings.** Every human-readable string renders through `dangerouslySetInnerHTML`, so content JSON carries real markup. Rendering it as `{value}` prints the tags on the page. Exceptions: `alt` / `aria-label` / `title` / `placeholder`, anything in `*-meta.json`, and URLs/ids.
3. **Putting metadata in the wrong file.** Page SEO lives in `content/<locale>-meta.json`, never as a `meta` key inside `en.json` / `ru.json`. TypeScript cannot catch this one — it type-checks fine and silently ships a page with no OG tags and a wrong canonical.

---

## Getting started

```bash
npm i
cp .env.example .env     # then fill in / adjust — see Environment variables
npm run dev              # http://localhost:3000
```

> **`TENANT` must be blank to see the main site.** The template ships it blank, so a fresh copy is correct — but if you set it to preview a tenant and forget to clear it, every main-site route 404s with no clue why. This is the single most common "why is nothing working" cause here. Check `.env` first.

## The five sites

Defined in [`src/tenants/config.ts`](src/tenants/config.ts). Each is routed by subdomain in production and pinned by the `TENANT` env var locally.

| Site                | `TENANT` value     | Route tree                           | Locales    | Default |
| ------------------- | ------------------ | ------------------------------------ | ---------- | ------- |
| Toyota Central Asia | _blank_            | `src/app/[locale]/`                  | `en`, `ru` | `en`    |
| Toyota Uzbekistan   | `uzbekistan`       | `src/app/uzbekistan/[locale]/`       | `ru`, `en` | `ru`    |
| Toyota Turkmenistan | `turkmenistan`     | `src/app/turkmenistan/[locale]/`     | `ru`, `en` | `ru`    |
| Toyota Tajikistan   | `tajikistan`       | `src/app/tajikistan/[locale]/`       | `ru`, `en` | `ru`    |
| Uzbekistan promo    | `uzbekistan-promo` | `src/app/uzbekistan-promo/[locale]/` | `ru`       | `ru`    |

```powershell
$env:TENANT = 'turkmenistan'; npm run dev   # preview one tenant
```

**`TENANT` overrides subdomain detection entirely** ([`src/proxy.ts`](src/proxy.ts)) — it is checked before the request host, so a non-blank value serves that tenant no matter which hostname you request.

**Tenant work is strictly scoped.** A task for one tenant may only touch `src/app/<tenant>/`, `messages/<tenant>/`, and that tenant's assets — never the main site or shared components. Reusable components always go in `src/components/`, never inside a tenant's own folder. Details in [`docs/tenants.md`](docs/tenants.md).

## Environment variables

Copy [`.env.example`](.env.example) to `.env` (gitignored). All are server-side; the few the browser needs are passed through `getPublicEnvironmentVariables()`.

| Variable                           | Purpose                                                                            |
| ---------------------------------- | ---------------------------------------------------------------------------------- |
| `TENANT`                           | **Pins the server to one site. Blank = main site.** Overrides subdomain detection. |
| `CMS_BASE_URL`                     | CMS API — news, social media, page collections.                                    |
| `CMS_VEHICLE_FUNCTIONS_BASE_URL`   | Vehicle/model data API.                                                            |
| `IDENTITY_BASE_URL`                | Identity/auth functions.                                                           |
| `ORIGIN_URL`                       | Canonical origin used for SEO metadata and absolute URLs.                          |
| `STORAGE_BASE_URL`                 | Azure blob account (origin).                                                       |
| `CACHED_STORAGE_BASE_URL`          | Front Door CDN in front of blob storage.                                           |
| `FORM_ASSETS_BASE_URL`             | ADP form engine assets (jsDelivr).                                                 |
| `UNAUTHORIZED_SSC_LOOKUP_BASE_URL` | Safety-campaign lookup endpoint.                                                   |
| `SSC_RECAPTCHA_SITE_KEY`           | reCAPTCHA site key for the SSC lookup form.                                        |

No storage **write** credential lives in the repo. The committed `CMS_SAS` in [`src/lib/configs.ts`](src/lib/configs.ts) is read-only; uploading an image needs a write SAS from the team.

## Commands

| Command               | What it does                                                                    |
| --------------------- | ------------------------------------------------------------------------------- |
| `npm run dev`         | Dev server (Turbopack) on port 3000                                             |
| `npm run build`       | Production build                                                                |
| `npm run start:local` | Serve a production build on port 8080                                           |
| `npm run typecheck`   | `tsc --noEmit` — **the fast way to verify**; catches wrong/missing content keys |
| `npm run lint`        | ESLint — must end with **0 errors** (warnings are pre-existing)                 |
| `npm run lint:fix`    | ESLint `--fix`                                                                  |
| `npm run format`      | Prettier over the whole repo — run before finishing                             |
| `npm run gen:map`     | Regenerate `docs/content-map.md`                                                |
| `npm run new-page`    | Scaffold a static page: `npm run new-page -- <slug>`                            |
| `npm run compress`    | Convert images to AVIF in place: `npm run compress <dir>`                       |

There is no test suite. `npm start` runs `server.js` (the iisnode entry for Azure) and is not for local use.

**Definition of done for any change:** `npm run typecheck` clean → `npm run lint:fix` → `npm run lint` at 0 errors → `npm run format`. Verify with `typecheck`, not `build`.

## How content works

There is **no page-builder CMS**. Every page is a static route that owns its content as JSON:

```
src/app/[locale]/<page>/
  page.tsx
  content/
    index.ts        ← barrel with the `satisfies` checks
    en.json         ← section props  (source of truth on the main site)
    ru.json         ← same keys      (source of truth on the tenants)
    en-meta.json    ← SEO only
    ru-meta.json
```

`en` is typed as the source of truth and the other locale is checked against it, so a missing key fails the build. Only collection data — news, social media, vehicle/model data — is fetched at runtime (`src/lib/cms/`).

**Images and 3D models are blob-hosted.** Content JSON stores a short path (`/site-assets/<site>/<page>/x.avif`) and `resolveAssetUrl()` ([`src/lib/asset-url.ts`](src/lib/asset-url.ts)) signs it at render time. Never hand-write a full URL: the container is not anonymously readable, so an unsigned URL returns **409**, not 404. `public/` now holds only form JSONs, per-tenant model data files, and the handful of genuinely shared root assets. Procedure: [`docs/agent-workflows.md`](docs/agent-workflows.md) → "Add or replace an image".

## Deployment

Azure Pipelines → Azure App Service on Windows via iisnode (`server.js` + `web.config`). `output: 'standalone'` must stay disabled for Windows compatibility.

Caching is CDN-only by design: the app renders `force-dynamic` with `cache: 'no-store'` fetches, and Azure Front Door caches for 30 minutes via the `CDN-Cache-Control` header in `next.config.ts`. **Do not reintroduce `revalidate`/ISR** — build-time prerendering once baked a wrong-language payload into `/en`, and ISR revalidation does not fire under Run From Package.
