/**
 * SEO model for the landing site.
 *
 * This module is the single source of truth for every page's `<head>` and for
 * the on-page copy of the per-tool pages. It is deliberately free of JSX so it
 * can be imported by both the React components and the server-side prerender
 * (`entry-server.tsx` / `scripts/prerender.mjs`) without pulling in the DOM.
 *
 * The same `PageMeta` drives two consumers:
 *   - the prerender, which serialises it to static `<head>` tags (`renderHeadTags`)
 *     so crawlers and link unfurlers see real metadata without running the SPA;
 *   - `useHead`, which re-applies it on client-side route changes.
 */

import { TOOL_CATEGORIES, type Tool, type ToolCategory } from "../data";

export const SITE_URL = "https://hexkit.apps.trinvh.com";
export const SITE_NAME = "Hexkit";
export const GITHUB_URL = "https://github.com/trinvh/hexkit";
export const RELEASES_URL = `${GITHUB_URL}/releases`;
/** The Hexkit web app (built in the app repo, copied to dist/app by `make app`). */
export const WEB_APP_PATH = "/app";

export interface ToolEntry {
  tool: Tool;
  category: ToolCategory;
}

/** Every tool flattened with its category, in catalogue order. */
export const TOOL_ENTRIES: ToolEntry[] = TOOL_CATEGORIES.flatMap((category) =>
  category.tools.map((tool) => ({ tool, category })),
);

export const TOOL_TOTAL = TOOL_ENTRIES.length;

const ENTRY_BY_SLUG = new Map<string, ToolEntry>(
  TOOL_ENTRIES.map((e) => [e.tool.slug, e]),
);

export function toolEntryBySlug(slug: string): ToolEntry | undefined {
  return ENTRY_BY_SLUG.get(slug);
}

export const TOOLS_PATH = "/tools";
export function toolPath(slug: string): string {
  return `${TOOLS_PATH}/${slug}`;
}

// ---------------------------------------------------------------------------
// Shared page-metadata shape
// ---------------------------------------------------------------------------

export interface FaqItem {
  q: string;
  a: string;
}

export interface RelatedLink {
  name: string;
  path: string;
}

export interface BreadcrumbStep {
  name: string;
  path: string;
}

/** Everything the `<head>` of a page needs. */
export interface PageMeta {
  title: string;
  description: string;
  canonical: string;
  keywords?: string[];
  /** Absolute URL of the social-card image. */
  ogImage: string;
  /** `og:type` — "website" for the home/index, "article" reads oddly here. */
  ogType: string;
  /** JSON-LD objects emitted as a single `@graph`. */
  jsonLd: Record<string, unknown>[];
}

/** A tool page's metadata plus the copy rendered into its body. */
export interface ToolSeo extends PageMeta {
  tool: Tool;
  category: ToolCategory;
  intro: string[];
  howTo: string[];
  faq: FaqItem[];
  related: RelatedLink[];
  breadcrumb: BreadcrumbStep[];
}

const DEFAULT_OG_IMAGE = `${SITE_URL}/screenshots/json-formatter.png`;

function abs(path: string): string {
  return path.startsWith("http") ? path : `${SITE_URL}${path}`;
}

/** Trim a string to a meta-description-friendly length on a word boundary. */
function clamp(text: string, max = 158): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 40 ? lastSpace : cut.length)}…`;
}

// ---------------------------------------------------------------------------
// Per-category framing used to generate natural, non-duplicate copy
// ---------------------------------------------------------------------------

interface CategoryFraming {
  /** Short noun for titles, e.g. "converter". */
  noun: string;
  /** Verb phrase for the how-to "paste" step. */
  inputVerb: string;
  /** What you can do with it, used in the intro's privacy paragraph. */
  useCase: string;
}

const CATEGORY_FRAMING: Record<string, CategoryFraming> = {
  "JSON & data": {
    noun: "data tool",
    inputVerb: "Paste your JSON, YAML, CSV or other structured data",
    useCase: "reshape configs and API payloads",
  },
  "Encode & decode": {
    noun: "encoder / decoder",
    inputVerb: "Paste the text or token you want to encode or decode",
    useCase: "decode tokens and inspect encoded data",
  },
  Convert: {
    noun: "converter",
    inputVerb: "Paste or type the value you want to convert",
    useCase: "convert between formats in seconds",
  },
  Generate: {
    noun: "generator",
    inputVerb: "Pick your options",
    useCase: "generate IDs, hashes and test data",
  },
  "Inspect & preview": {
    noun: "inspector",
    inputVerb: "Paste or drop in the content you want to inspect",
    useCase: "inspect and preview content",
  },
  Cryptography: {
    noun: "OpenPGP tool",
    inputVerb: "Paste your keys and message",
    useCase: "handle keys, signatures and encrypted messages",
  },
  Text: {
    noun: "text tool",
    inputVerb: "Paste the text you want to clean up",
    useCase: "clean up and reformat text",
  },
};

function framing(category: ToolCategory): CategoryFraming {
  return (
    CATEGORY_FRAMING[category.name] ?? {
      noun: "tool",
      inputVerb: "Paste your input",
      useCase: "get the job done",
    }
  );
}

// ---------------------------------------------------------------------------
// Flagship overrides — tighter copy for the highest-traffic head terms.
// Everything not overridden falls back to the generated defaults, which are
// still unique per tool (name + description + category + keywords differ).
// ---------------------------------------------------------------------------

interface ToolOverride {
  title?: string;
  description?: string;
  /** Replaces the generated how-to steps when present. */
  howTo?: string[];
  /** Extra FAQ entries, appended after the standard three. */
  faq?: FaqItem[];
}

const OVERRIDES: Record<string, ToolOverride> = {
  "json-formatter": {
    title: "JSON Formatter — Free & 100% Offline | Hexkit",
    description:
      "Format, validate and beautify JSON offline. Pretty-print, sort keys and filter with JSONPath — your JSON never leaves your machine. Free for personal use.",
    faq: [
      {
        q: "Can I format JSON without uploading it to a website?",
        a: "Yes — that's the whole point. Hexkit is a desktop app, so the JSON formatter runs entirely on your computer with no network requests. It's safe for production payloads and secrets.",
      },
      {
        q: "Does it validate and sort keys too?",
        a: "Yes. It validates as you type, reports the exact error location, can sort object keys alphabetically, and lets you pull out a subtree with a JSONPath expression.",
      },
    ],
  },
  "jwt-decoder": {
    title: "JWT Decoder — Decode & Verify Offline | Hexkit",
    description:
      "Decode JWT header, payload and signature offline and verify HS256/384/512 — your token never touches a server. Free desktop JWT debugger for macOS, Windows & Linux.",
    faq: [
      {
        q: "Is it safe to decode a production JWT here?",
        a: "Yes. Unlike web-based JWT debuggers, Hexkit runs locally and makes zero network calls, so an access token you paste never leaves your machine.",
      },
      {
        q: "Can it verify the signature?",
        a: "It decodes any JWT and verifies HMAC signatures (HS256, HS384, HS512) against a secret you provide. Decoding never requires the secret.",
      },
    ],
  },
  "base64-encode-decode": {
    title: "Base64 Encode / Decode — Free Offline Tool | Hexkit",
    description:
      "Encode and decode Base64 (standard and URL-safe) offline. No uploads, no tracking — runs locally on macOS, Windows and Linux. Free for personal use.",
    faq: [
      {
        q: "Does it support URL-safe Base64?",
        a: "Yes. You can switch between the standard alphabet and the URL- and filename-safe alphabet (RFC 4648 §5), with or without padding.",
      },
    ],
  },
  "uuid-generator": {
    title: "UUID Generator — v4, v7, ULID & Nano ID | Hexkit",
    description:
      "Generate UUID v4, UUID v7, ULID or Nano ID — single or in bulk — completely offline. Crypto-grade randomness, no network, free for personal use.",
    faq: [
      {
        q: "Which ID formats are supported?",
        a: "UUID v4 (random), UUID v7 (time-ordered), ULID and Nano ID. You can generate one or a whole batch at once and optionally lowercase the output.",
      },
      {
        q: "Are the UUIDs cryptographically random?",
        a: "Yes. Random IDs use your operating system's cryptographically secure RNG via the Rust core, generated locally with no network involved.",
      },
    ],
  },
  "hash-generator": {
    title: "Hash Generator — MD5, SHA-256, SHA-512 | Hexkit",
    description:
      "Compute MD5, SHA-1, SHA-256, SHA-384 and SHA-512 hashes offline, all at once. No uploads — your input is hashed locally. Free desktop tool.",
    faq: [
      {
        q: "Which hash algorithms can it compute?",
        a: "MD5, SHA-1, SHA-256, SHA-384 and SHA-512 — all computed in one shot from the same input. For keyed hashes, use the HMAC tool.",
      },
    ],
  },
  "hmac-generator": {
    title: "HMAC Generator — SHA-256 & more, Offline | Hexkit",
    description:
      "Generate keyed HMAC digests (HMAC-SHA256, SHA-512 and more) offline. Your key and message stay on your machine. Free for personal use.",
  },
  "regex-tester": {
    title: "Regex Tester — Live & Offline | Hexkit",
    description:
      "Test and debug regular expressions live, offline. See captures, match offsets and run replacements — no data leaves your machine. Free desktop regex tester.",
    faq: [
      {
        q: "Does it show capture groups and replacements?",
        a: "Yes. Matches highlight as you type, with capture groups and match offsets listed, and a replace field that previews the substituted output.",
      },
    ],
  },
  "unix-timestamp-converter": {
    title: "Unix Timestamp Converter — Epoch ↔ Date | Hexkit",
    description:
      "Convert Unix timestamps (seconds, ms, µs, ns) to and from ISO, RFC 2822 and human dates — offline. No network, free for personal use.",
  },
  "pgp-key-generator": {
    title: "PGP Key Generator — Ed25519 OpenPGP, Offline | Hexkit",
    description:
      "Generate an Ed25519 + Curve25519 OpenPGP key pair offline, ASCII-armored, with an optional passphrase. Keys are minted locally and never uploaded.",
    faq: [
      {
        q: "Are the private keys ever sent anywhere?",
        a: "No. The key pair is generated entirely on your machine by Hexkit's Rust core. Nothing is uploaded, logged or transmitted — the private key only exists on your computer.",
      },
      {
        q: "Is the output compatible with GnuPG?",
        a: "Yes. Keys are standard ASCII-armored OpenPGP and interoperate with GnuPG and other OpenPGP implementations.",
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// Copy generators
// ---------------------------------------------------------------------------

function defaultTitle(tool: Tool): string {
  return `${tool.name} — Free, offline & private | ${SITE_NAME}`;
}

function defaultDescription(tool: Tool): string {
  return clamp(
    `${tool.description} Runs 100% offline in Hexkit — no uploads, no tracking. Free for personal use on macOS, Windows and Linux.`,
  );
}

function buildIntro(tool: Tool, category: ToolCategory): string[] {
  const f = framing(category);
  return [
    `${tool.name} is one of ${TOOL_TOTAL} tools in Hexkit, a desktop developer toolbox that runs entirely on your own machine. ${tool.description}`,
    `Because Hexkit is a native app rather than a web page, anything you paste into the ${tool.name.toLowerCase()} stays local — there are no uploads, no accounts and no telemetry. You can ${f.useCase} even with the network turned off, which makes it safe for tokens, keys and production data.`,
  ];
}

function buildHowTo(tool: Tool, category: ToolCategory): string[] {
  const override = OVERRIDES[tool.slug]?.howTo;
  if (override) return override;
  const f = framing(category);
  return [
    `Open Hexkit and select "${tool.name}", or press the command-palette key and start typing its name.`,
    `${f.inputVerb}. ${tool.description}`,
    `Read or copy the result. Everything is computed locally by Hexkit's Rust core, so nothing is ever uploaded.`,
  ];
}

function buildFaq(tool: Tool): FaqItem[] {
  const base: FaqItem[] = [
    {
      q: `Is ${tool.name} free?`,
      a: `Yes. ${tool.name} is part of Hexkit, which is free for personal and non-commercial use on macOS, Windows and Linux.`,
    },
    {
      q: `Does ${tool.name} work offline?`,
      a: `Completely. Hexkit runs every tool locally with no network access, so ${tool.name} works on a plane or an air-gapped machine.`,
    },
    {
      q: `Is my data uploaded anywhere?`,
      a: `No. Hexkit makes no network calls and has no telemetry — whatever you paste stays on your computer.`,
    },
  ];
  const extra = OVERRIDES[tool.slug]?.faq ?? [];
  return [...base, ...extra];
}

function buildRelated(entry: ToolEntry): RelatedLink[] {
  const sameCategory = entry.category.tools
    .filter((t) => t.slug !== entry.tool.slug)
    .map((t) => ({ name: t.name, path: toolPath(t.slug) }));
  if (sameCategory.length >= 6) return sameCategory.slice(0, 6);
  // Top up from other categories so every page has a healthy internal-link set.
  const fill = TOOL_ENTRIES.filter(
    (e) =>
      e.category.name !== entry.category.name &&
      e.tool.slug !== entry.tool.slug,
  )
    .slice(0, 6 - sameCategory.length)
    .map((e) => ({ name: e.tool.name, path: toolPath(e.tool.slug) }));
  return [...sameCategory, ...fill];
}

// ---------------------------------------------------------------------------
// JSON-LD builders
// ---------------------------------------------------------------------------

function softwareAppLd(extra?: Record<string, unknown>): Record<string, unknown> {
  return {
    "@type": "SoftwareApplication",
    name: SITE_NAME,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "macOS, Windows, Linux",
    description:
      "A fast, offline, cross-platform desktop toolbox with 50+ developer utilities. Everything runs locally — no network, no tracking.",
    url: SITE_URL,
    downloadUrl: RELEASES_URL,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    ...extra,
  };
}

function breadcrumbLd(steps: BreadcrumbStep[]): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: steps.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.name,
      item: abs(s.path),
    })),
  };
}

function faqLd(faq: FaqItem[]): Record<string, unknown> {
  return {
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

// ---------------------------------------------------------------------------
// Public builders
// ---------------------------------------------------------------------------

export function buildToolSeo(entry: ToolEntry): ToolSeo {
  const { tool, category } = entry;
  const override = OVERRIDES[tool.slug];
  const canonical = abs(toolPath(tool.slug));
  const breadcrumb: BreadcrumbStep[] = [
    { name: "Home", path: "/" },
    { name: "Tools", path: TOOLS_PATH },
    { name: tool.name, path: toolPath(tool.slug) },
  ];
  const faq = buildFaq(tool);
  const ogImage = tool.screenshot ? abs(tool.screenshot) : DEFAULT_OG_IMAGE;

  return {
    tool,
    category,
    title: override?.title ?? defaultTitle(tool),
    description: override?.description ?? defaultDescription(tool),
    keywords: tool.keywords,
    canonical,
    ogImage,
    ogType: "website",
    intro: buildIntro(tool, category),
    howTo: buildHowTo(tool, category),
    faq,
    related: buildRelated(entry),
    breadcrumb,
    jsonLd: [
      softwareAppLd(),
      breadcrumbLd(breadcrumb),
      faqLd(faq),
    ],
  };
}

export function homeMeta(): PageMeta {
  return {
    title: "Hexkit — The offline developer toolbox",
    description:
      `${TOOL_TOTAL}+ everyday developer utilities — JSON, JWT, hashing, converters, generators, OpenPGP and more — in one fast desktop app. 100% offline, no tracking.`,
    canonical: `${SITE_URL}/`,
    keywords: [
      "offline developer tools",
      "developer toolbox",
      "json formatter",
      "jwt decoder",
      "base64",
      "uuid generator",
      "desktop dev tools",
    ],
    ogImage: DEFAULT_OG_IMAGE,
    ogType: "website",
    jsonLd: [softwareAppLd({ "@id": `${SITE_URL}/#app` })],
  };
}

export function toolsIndexMeta(): PageMeta {
  return {
    title: `All ${TOOL_TOTAL} Tools — Free & Offline | Hexkit`,
    description: clamp(
      `Browse all ${TOOL_TOTAL} Hexkit developer tools — formatters, encoders, converters, generators, inspectors and OpenPGP utilities. Every one runs 100% offline, free for personal use.`,
    ),
    canonical: abs(TOOLS_PATH),
    keywords: [
      "developer tools",
      "offline developer tools",
      "online developer tools alternative",
      "dev utilities",
    ],
    ogImage: DEFAULT_OG_IMAGE,
    ogType: "website",
    jsonLd: [
      softwareAppLd(),
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Tools", path: TOOLS_PATH },
      ]),
      {
        "@type": "ItemList",
        itemListElement: TOOL_ENTRIES.map((e, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: e.tool.name,
          url: abs(toolPath(e.tool.slug)),
        })),
      },
    ],
  };
}

export function demoMeta(): PageMeta {
  return {
    title: `Demo — All ${TOOL_TOTAL} Tools at a Glance | Hexkit`,
    description: clamp(
      `See every Hexkit tool with a screenshot and a short description. ${TOOL_TOTAL} offline developer utilities in one window — JSON, JWT, hashing, OpenPGP and more.`,
    ),
    canonical: `${SITE_URL}/demo`,
    keywords: ["hexkit demo", "developer tools screenshots", "offline dev tools"],
    ogImage: DEFAULT_OG_IMAGE,
    ogType: "website",
    jsonLd: [softwareAppLd()],
  };
}

/** Resolve the head metadata for any route — used by SSR and `useHead`. */
export function seoForPath(pathname: string): PageMeta {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/") return homeMeta();
  if (path === TOOLS_PATH) return toolsIndexMeta();
  if (path === "/demo") return demoMeta();
  if (path.startsWith(`${TOOLS_PATH}/`)) {
    const slug = path.slice(TOOLS_PATH.length + 1);
    const entry = toolEntryBySlug(slug);
    if (entry) return buildToolSeo(entry);
  }
  // Unknown path → home metadata (SPA fallback renders Home anyway).
  return homeMeta();
}

// ---------------------------------------------------------------------------
// Server-side head serialisation
// ---------------------------------------------------------------------------

function escAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function jsonLdScript(graph: Record<string, unknown>[]): string {
  const payload = {
    "@context": "https://schema.org",
    "@graph": graph,
  };
  // Escape `<` so a value can never break out of the <script> element.
  const json = JSON.stringify(payload).replace(/</g, "\\u003c");
  return `<script type="application/ld+json">${json}</script>`;
}

/** Serialise a PageMeta to the `<head>` tags injected by the prerender. */
export function renderHeadTags(meta: PageMeta): string {
  const tags: string[] = [
    `<title>${escAttr(meta.title)}</title>`,
    `<meta name="description" content="${escAttr(meta.description)}" />`,
    `<link rel="canonical" href="${escAttr(meta.canonical)}" />`,
  ];
  if (meta.keywords?.length) {
    tags.push(
      `<meta name="keywords" content="${escAttr(meta.keywords.join(", "))}" />`,
    );
  }
  tags.push(
    `<meta property="og:type" content="${escAttr(meta.ogType)}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${escAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escAttr(meta.description)}" />`,
    `<meta property="og:url" content="${escAttr(meta.canonical)}" />`,
    `<meta property="og:image" content="${escAttr(meta.ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${escAttr(meta.ogImage)}" />`,
    jsonLdScript(meta.jsonLd),
  );
  return tags.join("\n    ");
}
