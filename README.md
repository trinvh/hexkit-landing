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
| `make preview`    | Build, then preview the production bundle locally        |
| `make typecheck`  | Run the TypeScript type checker                         |
| `make deploy`     | Build and deploy to Cloudflare                          |
| `make deploy-dry` | Build and validate the deploy without publishing        |
| `make clean`      | Remove build output and local caches                    |

## Deploying to Cloudflare

1. Install dependencies: `make install`
2. Authenticate once: `pnpm exec wrangler login`
3. Deploy: `make deploy`

`make deploy` builds the site to `dist/` and runs `wrangler deploy`, which
uploads both the Worker (`src/worker/index.ts`) and the static assets. The
Worker name and asset binding live in [`wrangler.toml`](./wrangler.toml).

To attach a custom domain, add the zone in your Cloudflare account and
uncomment the `[[routes]]` block in `wrangler.toml`.

## Project layout

```
.
├── index.html            # HTML shell + font preloads
├── src/
│   ├── main.tsx          # React entry
│   ├── App.tsx           # Page sections (nav, hero, features, tools, pricing)
│   ├── data.ts           # Tool/feature content
│   ├── index.css         # Tailwind v4 theme tokens + base styles
│   └── worker/index.ts   # Cloudflare Worker (assets + /api/* stub)
├── wrangler.toml
└── Makefile
```

## License

Part of the Hexkit project. Source-available under the
[PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0).
Free for personal use.
