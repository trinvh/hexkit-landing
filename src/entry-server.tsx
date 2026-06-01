/**
 * Server entry used only at build time by scripts/prerender.mjs.
 *
 * `render(url)` produces the static HTML for a route plus the serialised
 * `<head>` tags for it. The client (main.tsx) hydrates this markup with an
 * equivalent BrowserRouter tree.
 */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { App } from "./App";
import {
  renderHeadTags,
  seoForPath,
  toolPath,
  TOOL_ENTRIES,
  TOOLS_PATH,
} from "./lib/seo";

export interface RenderResult {
  html: string;
  head: string;
}

export function render(url: string): RenderResult {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  const head = renderHeadTags(seoForPath(url));
  return { html, head };
}

/** Every route the prerender should emit a static HTML file for. */
export function prerenderPaths(): string[] {
  return [
    "/",
    TOOLS_PATH,
    "/demo",
    ...TOOL_ENTRIES.map((entry) => toolPath(entry.tool.slug)),
  ];
}
