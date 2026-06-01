import { useEffect } from "react";
import type { PageMeta } from "./seo";

/**
 * Keep the document `<head>` in sync with the active page on client-side
 * navigation. The prerender writes the correct tags into each static HTML
 * file, so this hook is what updates them when react-router swaps pages
 * without a full reload. It runs in an effect, so it never affects SSR or
 * hydration.
 */
export function useHead(meta: PageMeta): void {
  useEffect(() => {
    document.title = meta.title;

    upsertMeta("name", "description", meta.description);
    upsertMeta("name", "keywords", (meta.keywords ?? []).join(", "));
    upsertCanonical(meta.canonical);

    upsertMeta("property", "og:type", meta.ogType);
    upsertMeta("property", "og:title", meta.title);
    upsertMeta("property", "og:description", meta.description);
    upsertMeta("property", "og:url", meta.canonical);
    upsertMeta("property", "og:image", meta.ogImage);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", meta.title);
    upsertMeta("name", "twitter:description", meta.description);
    upsertMeta("name", "twitter:image", meta.ogImage);

    upsertJsonLd(meta.jsonLd);
    // `canonical` is unique per route and stable for a given page, so it is a
    // sufficient dependency key without re-running on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [meta.canonical]);
}

function upsertMeta(attr: "name" | "property", key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function upsertJsonLd(graph: Record<string, unknown>[]): void {
  // Reuse the script the prerender already emitted, if any.
  let el = document.head.querySelector<HTMLScriptElement>(
    'script[type="application/ld+json"]',
  );
  if (!el) {
    el = document.createElement("script");
    el.type = "application/ld+json";
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  });
}
