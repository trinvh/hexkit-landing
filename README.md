# Hexkit landing page

Marketing site for **Hexkit** — the fast, offline developer toolbox. Built with
Vite + React 19 + Tailwind CSS v4 and deployed to **Cloudflare** with Wrangler.

The site is served by a small Cloudflare Worker that hands static requests to
the `ASSETS` binding and reserves `/api/*` for future license checkout and
validation endpoints.

## Stack

- **Vite 8** + **React 19** + **TypeScript** (strict)
- **Tailwind CSS v4** via `@tailwindcss/vite`
- **Cloudflare Workers** with [Static Assets](https://developers.cloudflare.com/workers/static-assets/)
- **Wrangler** for local dev and deploys

## Quick start

```bash
make install     # install dependencies (pnpm by default)
make dev         # http://localhost:5173
```

Prefer npm or yarn? Pass `PM`:

```bash
make dev PM=npm
```

## Tasks

Run `make help` to list everything. The common ones:

| Command           | What it does                                            |
| ----------------- | ------------------------------------------------------- |
| `make install`    | Install dependencies                                    |
| `make dev`        | Start the Vite dev server                               |
| `make build`      | Type-check and build the static site to `dist/`         |
| `make site`       | Build the landing + the Hexkit web app into `dist/app`  |
| `make preview`    | Build everything and serve it via `wrangler dev` (:8787) |
| `make typecheck`  | Run the TypeScript type checker                         |
| `make deploy`     | Build and deploy to Cloudflare                          |
| `make deploy-dry` | Build and validate the deploy without publishing        |
| `make clean`      | Remove build output and local caches                    |

## Deploying to Cloudflare

1. Install dependencies: `make install`
2. Authenticate once: `pnpm exec wrangler login`
3. Deploy: `make deploy`

`make deploy` builds the site to `dist/` (including the Hexkit web app at
`/app`, built from the app repo at `HEXKIT_DIR`, default `../hexkit-devutils`)
and runs `wrangler deploy`, which
uploads both the Worker (`src/worker/index.ts`) and the static assets. The
Worker name and asset binding live in [`wrangler.toml`](./wrangler.toml).

To attach a custom domain, add the zone in your Cloudflare account and
uncomment the `[[routes]]` block in `wrangler.toml`.

## Live tools on tool pages

Tool pages with an `appTool` id in `src/data.ts` embed that tool from the
Hexkit web app (`/app?embed=<id>`) in an iframe right under the H1. The
iframe loads after the page's `load` event, inside a fixed-height placeholder,
so it doesn't affect LCP or CLS. Everything runs in the visitor's browser via
WebAssembly; no data is sent anywhere. See `docs/web-version.md` in the app
repo.

## SEO & prerendering

The site is a React SPA, but every route is **prerendered to static HTML at
build time** so crawlers and link unfurlers get real content and per-page
metadata without running any JS. Each tool gets its own page at
`/tools/<slug>` with a unique `<title>`, meta description, canonical URL,
Open Graph / Twitter card, JSON-LD (`SoftwareApplication`, `BreadcrumbList`,
`FAQPage`) and on-page copy (intro, how-to, FAQ, related tools). The build
also emits `sitemap.xml`; `robots.txt` lives in `public/`.

How it fits together:

- **`src/lib/seo.ts`** — the single source of truth for every page's metadata
  and the per-tool copy. Pure (no JSX) so it is shared by the components, the
  client `useHead` hook and the server prerender. Keyword targeting and the
  flagship `OVERRIDES` map live here.
- **`src/data.ts`** — the tool catalogue, now with a stable `slug` and
  `keywords` per tool. **Never change a published slug** (it's the URL); add a
  redirect instead.
- **`src/entry-server.tsx` + `scripts/prerender.mjs`** — render each route with
  `StaticRouter` and write `dist/<route>/index.html`. `main.tsx` hydrates that
  markup on the client.

`make build` runs the client build, the SSR build (`dist-ssr/`, not deployed)
and the prerender in sequence. After adding a tool to `src/data.ts`, just
rebuild — its page, sitemap entry and internal links are generated
automatically.

## Project layout

```
.
├── index.html            # HTML shell; per-page <head> is injected at build time
├── src/
│   ├── main.tsx          # React entry (hydrates prerendered markup)
│   ├── App.tsx           # Route table (shared by client + prerender)
│   ├── entry-server.tsx  # Build-time SSR entry (StaticRouter)
│   ├── data.ts           # Tool/feature content (slug + keywords per tool)
│   ├── pages/            # Home, Tools index, ToolPage, Demo
│   ├── lib/seo.ts        # Per-page metadata, JSON-LD, copy generator
│   ├── lib/useHead.ts    # Client-side <head> sync on route changes
│   ├── index.css         # Tailwind v4 theme tokens + base styles
│   └── worker/index.ts   # Cloudflare Worker (assets + /api/* stub)
├── scripts/prerender.mjs # Renders every route to static HTML + sitemap.xml
├── public/robots.txt
├── wrangler.toml
└── Makefile
```

## License

Part of the Hexkit project. Source-available under the
[PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0).
Free for personal use.
