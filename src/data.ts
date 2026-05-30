import {
  Braces,
  KeyRound,
  Repeat,
  Sparkles,
  Eye,
  Type,
  type LucideIcon,
} from "lucide-react";

export interface ToolCategory {
  name: string;
  icon: LucideIcon;
  tools: string[];
}

/** Representative grouping of the toolbox shown on the landing page. */
export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    name: "JSON & data",
    icon: Braces,
    tools: [
      "JSON formatter",
      "YAML ↔ JSON",
      "CSV ↔ JSON",
      "SQL formatter",
      "XML formatter",
      "HTML → JSX",
      "PHP array ↔ JSON",
    ],
  },
  {
    name: "Encode & decode",
    icon: KeyRound,
    tools: [
      "Base64 string",
      "Base64 image",
      "URL encode / decode",
      "HTML entities",
      "JWT debugger",
      "Backslash escape",
      "Luhn checker",
      "BER-TLV / EMV decoder",
    ],
  },
  {
    name: "Convert",
    icon: Repeat,
    tools: [
      "Number base",
      "Color converter",
      "Unix time",
      "Cron parser",
      "Case converter",
      "cURL → code",
    ],
  },
  {
    name: "Generate",
    icon: Sparkles,
    tools: [
      "UUID / ULID",
      "Hash (MD5–SHA512)",
      "HMAC",
      "QR code",
      "Lorem ipsum",
      "X.509 certificate",
      "Test credit card numbers",
    ],
  },
  {
    name: "Inspect & preview",
    icon: Eye,
    tools: [
      "RegExp tester",
      "Markdown preview",
      "HTML preview",
      "X.509 inspector",
      "QR reader",
    ],
  },
  {
    name: "Text",
    icon: Type,
    tools: [
      "Text diff",
      "String inspector",
      "CSS / SCSS / Less beautify",
      "HTML beautify",
      "JS minify",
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
