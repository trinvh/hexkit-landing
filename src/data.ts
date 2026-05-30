import {
  Braces,
  KeyRound,
  Repeat,
  Sparkles,
  Eye,
  Type,
  type LucideIcon,
} from "lucide-react";

export interface Tool {
  name: string;
  description: string;
  /** Path under `public/screenshots/`, when one exists. */
  screenshot?: string;
}

export interface ToolCategory {
  name: string;
  icon: LucideIcon;
  tools: Tool[];
}

/**
 * Complete tool catalogue, organised by the same categories the desktop app
 * uses. `screenshot` is set only where a real PNG lives under
 * `public/screenshots/`; everything else shows the "coming soon" placeholder
 * on the /demo page.
 */
export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    name: "JSON & data",
    icon: Braces,
    tools: [
      { name: "JSON formatter", description: "Pretty-print, validate and sort keys, with a JSONPath filter to grab subtrees.", screenshot: "/screenshots/json-formatter.png" },
      { name: "JSON minify", description: "Strip whitespace down to a single line for embedding in headers or env vars." },
      { name: "YAML ↔ JSON", description: "Round-trip between YAML and JSON without losing comments or quoting." },
      { name: "CSV ↔ JSON", description: "Convert CSV rows to JSON arrays of objects (and back), header-aware." },
      { name: "SQL formatter", description: "Re-indent SQL statements using a dialect-agnostic tokenizer.", screenshot: "/screenshots/sql-formatter.png" },
      { name: "XML formatter", description: "Beautify or minify XML with an XPath filter for subtree extraction.", screenshot: "/screenshots/xml-tool.png" },
      { name: "HTML → JSX", description: "Convert raw HTML to React-friendly JSX (className, self-closing tags, etc.)." },
      { name: "PHP array ↔ JSON", description: "Parse PHP's serialize() format and emit JSON, or go the other way." },
      { name: "SVG → CSS", description: "Inline an SVG as a CSS background-image (URL-encoded data URI)." },
      { name: "JSON → Code", description: "Generate type definitions (TypeScript, Rust, Go, …) from a JSON sample." },
    ],
  },
  {
    name: "Encode & decode",
    icon: KeyRound,
    tools: [
      { name: "Base64 string", description: "Encode and decode Base64 in URL-safe and standard alphabets.", screenshot: "/screenshots/base64.png" },
      { name: "Base64 image", description: "Convert images to Base64 data URIs and preview them inline." },
      { name: "URL encode / decode", description: "Percent-encode arbitrary strings or decode them back.", screenshot: "/screenshots/url-encoder.png" },
      { name: "URL parser", description: "Break a URL into scheme, host, path, query parameters and fragment." },
      { name: "Hex encode / decode", description: "Convert text ↔ hexadecimal bytes.", screenshot: "/screenshots/hex-ascii.png" },
      { name: "HTML entities", description: "Escape or unescape HTML entities (&amp;, &lt;, &quot;, etc.).", screenshot: "/screenshots/html-entity.png" },
      { name: "JWT debugger", description: "Decode header + payload + signature, and verify HS256/384/512 signatures." },
      { name: "Backslash escape", description: "Escape or unescape control characters (tabs, newlines, quotes…).", screenshot: "/screenshots/backslash-escape.png" },
      { name: "Luhn checker", description: "Validate Luhn-checked numbers (credit cards, IMEI, ID numbers) and propose the correct check digit." },
      { name: "BER-TLV / EMV decoder", description: "Parse EMV chip-card data into a nested tag tree with EMV tag names attached." },
      { name: "X.509 certificate", description: "Decode PEM/DER certificates into issuer, subject, SANs, fingerprints and validity windows.", screenshot: "/screenshots/x509-decoder.png" },
    ],
  },
  {
    name: "Convert",
    icon: Repeat,
    tools: [
      { name: "Number base", description: "Convert between binary, octal, decimal, hex and a custom base (2–36)." },
      { name: "Unix time", description: "Convert between epochs (s / ms / µs / ns) and ISO / RFC 2822 / human dates." },
      { name: "Cron parser", description: "Explain a cron expression in English and preview the next runs." },
      { name: "Case converter", description: "Re-case identifiers to camelCase, PascalCase, snake_case, kebab-case, CONSTANT, Title and more." },
      { name: "Color converter", description: "Convert HEX (incl. alpha), RGB(A), HSL(A), HSB, HWB and CMYK with a built-in picker." },
      { name: "cURL → code", description: "Turn a curl command into idiomatic JavaScript / Python / Go / Rust HTTP code." },
    ],
  },
  {
    name: "Generate",
    icon: Sparkles,
    tools: [
      { name: "UUID / ULID / Nano ID", description: "Generate UUID v4, UUID v7, ULID or Nano ID — single or batches, optionally lowercased." },
      { name: "Hash (MD5 → SHA-512)", description: "Compute MD5, SHA-1, SHA-256, SHA-384 and SHA-512 in one shot." },
      { name: "HMAC", description: "Keyed HMAC with the same set of algorithms." },
      { name: "Random string", description: "Crypto-grade random strings with selectable character classes and length." },
      { name: "Lorem ipsum", description: "Generate placeholder words or paragraphs." },
      { name: "QR code", description: "Render a QR code as SVG (downloadable) at multiple resolutions." },
      { name: "X.509 certificate generator", description: "Mint test self-signed certificates with custom SANs and validity." },
      { name: "Test credit card numbers", description: "Generate Luhn-valid TEST card numbers across Visa, Mastercard, Amex, Discover, JCB, Diners and UnionPay." },
    ],
  },
  {
    name: "Inspect & preview",
    icon: Eye,
    tools: [
      { name: "RegExp tester", description: "Live-test and replace with regex; shows captures and match offsets." },
      { name: "Markdown preview", description: "Side-by-side rendered preview with GitHub-flavoured Markdown." },
      { name: "HTML preview", description: "Render arbitrary HTML in a sandboxed iframe next to the source." },
      { name: "X.509 inspector", description: "Tree view of a certificate's fields, extensions and signature chain." },
      { name: "QR reader", description: "Drop a QR image and read the encoded payload." },
      { name: "String inspector", description: "Character, byte, word and line counts; codepoint breakdown." },
      { name: "ID inspector", description: "Detect the kind, version and variant of an ID (UUID, ULID, Nano ID, etc.)." },
    ],
  },
  {
    name: "Text",
    icon: Type,
    tools: [
      {
        name: "Text diff",
        description: "Line-by-line diff with optional JSON / XML normalisation and key sorting.",
        screenshot: "/screenshots/text-diff-checker.png",
      },
      { name: "Line sort / dedupe / trim", description: "Sort, reverse, dedupe and trim lines in one pass." },
      { name: "CSS / SCSS / Less beautify", description: "Beautify or minify CSS, SCSS and Less from one input.", screenshot: "/screenshots/css-formatter.png" },
      { name: "HTML beautify / minify", description: "Re-indent HTML or strip whitespace, comment-preserving.", screenshot: "/screenshots/html-formatter.png" },
      { name: "XML beautify / minify", description: "Re-indent or compact XML, comment-aware." },
      { name: "JS minify", description: "Quickly minify JavaScript snippets without setting up a bundler." },
    ],
  },
];

export interface Feature {
  title: string;
  body: string;
  span?: boolean;
}

export const FEATURES: Feature[] = [
  {
    title: "Everything stays on your machine",
    body: "No network calls, no telemetry, no accounts. Paste a JWT or an API key and it never leaves your laptop — the whole toolbox works on a plane.",
    span: true,
  },
  {
    title: "Open anything, instantly",
    body: "A command palette puts every tool one keystroke away. Smart detection guesses the right tool from whatever you paste.",
  },
  {
    title: "Syntax highlighting everywhere",
    body: "JSON, XML, SQL, code — output is highlighted, foldable, and easy to scan, in both light and dark themes.",
  },
  {
    title: "Work in tabs",
    body: "Open the same tool twice, keep separate scratchpads, and pick up exactly where you left off — tab state survives a restart.",
  },
  {
    title: "Native & fast",
    body: "Built on a Rust core and a system WebView. Tiny memory footprint, instant cold start, signed builds for macOS, Windows and Linux.",
  },
];
