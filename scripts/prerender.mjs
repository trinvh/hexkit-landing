/**
 * Static prerender for the Hexkit landing site.
 *
 * Runs after `vite build` (client) and `vite build --ssr` (server bundle).
 * For every route declared in entry-server.tsx it:
 *   1. renders the React tree to HTML and computes the page's <head> tags,
 *   2. injects both into the built dist/index.html template,
 *   3. writes dist/<route>/index.html.
 * Finally it emits dist/sitemap.xml.
 *
 * Cloudflare Workers Static Assets serves dist/<route>/index.html for
 * /<route>, and still falls back to the (prerendered) home index.html for
 * unknown paths, so the SPA keeps working.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const SITE_URL = "https://hexkit.apps.trinvh.com";

const templatePath = join(dist, "index.html");
if (!existsSync(templatePath)) {
  console.error(
    "[prerender] dist/index.html not found — run `vite build` first.",
  );
  process.exit(1);
}
const rawTemplate = readFileSync(templatePath, "utf8");

// Strip the placeholder <title> and description so the injected per-page tags
// are the only ones present (no duplicate titles in the output).
const template = rawTemplate
  .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
  .replace(/<meta\s+name="description"[\s\S]*?\/>\s*/i, "");

const { render, prerenderPaths } = await import(
  join(root, "dist-ssr", "entry-server.js")
);

const paths = prerenderPaths();
let written = 0;

for (const route of paths) {
  const { html, head } = render(route);

  const page = template
    .replace("</head>", `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

  const outPath =
    route === "/"
      ? join(dist, "index.html")
      : join(dist, route.replace(/^\//, ""), "index.html");

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, page, "utf8");
  written += 1;
}

// ---- sitemap.xml ----------------------------------------------------------
const urls = paths.map((p) => (p === "/" ? "/" : p));
const lastmod = process.env.SOURCE_DATE || new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((u) => {
    const loc = `${SITE_URL}${u}`;
    const priority = u === "/" ? "1.0" : u === "/tools" ? "0.9" : "0.8";
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  })
  .join("\n")}
</urlset>
`;
writeFileSync(join(dist, "sitemap.xml"), sitemap, "utf8");

console.log(
  `[prerender] wrote ${written} HTML pages + sitemap.xml (${urls.length} urls).`,
);
