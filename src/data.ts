import {
  Braces,
  KeyRound,
  Repeat,
  Sparkles,
  Eye,
  Type,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export interface Tool {
  name: string;
  description: string;
  /**
   * Stable, SEO-friendly URL slug. The tool's dedicated page lives at
   * `/tools/<slug>`. Never change a published slug — add a redirect instead.
   */
  slug: string;
  /**
   * Search keywords this tool should rank for. The first entry is treated as
   * the primary head term; the rest are long-tail / synonym coverage. Used to
   * build per-page `<meta name="keywords">`, the intro copy and FAQ.
   */
  keywords: string[];
  /** Alternate names people search for (rendered as "also known as"). */
  aka?: string[];
  /**
   * Hexkit tool id (`src/tools/registry.ts` in the app repo) to embed live on
   * the tool page via the web build at `/app/?embed=<id>`. Omit for tools that
   * can't run in a browser or don't exist in the app yet. Registry ids are a
   * cross-repo contract: rename one there and update it here.
   */
  appTool?: string;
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
 * on the /demo page and a CTA-only hero on the tool page.
 */
export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    name: "JSON & data",
    icon: Braces,
    tools: [
      {
        name: "JSON formatter",
        slug: "json-formatter",
        appTool: "json-format",
        description:
          "Pretty-print, validate and sort keys, with a JSONPath filter to grab subtrees.",
        keywords: [
          "json formatter",
          "json beautifier",
          "json validator",
          "json pretty print",
          "format json offline",
          "json viewer",
        ],
        aka: ["JSON beautifier", "JSON validator", "JSON viewer"],
        screenshot: "/screenshots/json-formatter.png",
      },
      {
        name: "JSON minify",
        slug: "json-minifier",
        appTool: "json-format",
        description:
          "Strip whitespace down to a single line for embedding in headers or env vars.",
        keywords: [
          "json minifier",
          "minify json",
          "compact json",
          "json compressor",
          "json to one line",
        ],
        aka: ["JSON compressor"],
        screenshot: "/screenshots/json-minify.png",
      },
      {
        name: "YAML ↔ JSON",
        slug: "yaml-to-json",
        appTool: "yaml-json",
        description:
          "Round-trip between YAML and JSON without losing comments or quoting.",
        keywords: [
          "yaml to json",
          "json to yaml",
          "yaml converter",
          "convert yaml to json",
          "yaml json converter",
        ],
        aka: ["YAML to JSON converter", "JSON to YAML"],
        screenshot: "/screenshots/yaml-to-json.png",
      },
      {
        name: "CSV ↔ JSON",
        slug: "csv-to-json",
        appTool: "csv-json",
        description:
          "Convert CSV rows to JSON arrays of objects (and back), header-aware.",
        keywords: [
          "csv to json",
          "json to csv",
          "csv converter",
          "convert csv to json",
          "csv json converter",
        ],
        aka: ["CSV to JSON converter", "JSON to CSV"],
        screenshot: "/screenshots/csv-to-json.png",
      },
      {
        name: "SQL formatter",
        slug: "sql-formatter",
        appTool: "sql-formatter",
        description: "Re-indent SQL statements using a dialect-agnostic tokenizer.",
        keywords: [
          "sql formatter",
          "format sql",
          "sql beautifier",
          "sql pretty print",
          "sql query formatter",
        ],
        aka: ["SQL beautifier"],
        screenshot: "/screenshots/sql-formatter.png",
      },
      {
        name: "XML formatter",
        slug: "xml-formatter",
        appTool: "xml-beautify",
        description: "Beautify or minify XML with an XPath filter for subtree extraction.",
        keywords: [
          "xml formatter",
          "xml beautifier",
          "format xml",
          "xpath tester",
          "xml validator",
        ],
        aka: ["XML beautifier", "XPath tester"],
        screenshot: "/screenshots/xml-tool.png",
      },
      {
        name: "HTML → JSX",
        slug: "html-to-jsx",
        appTool: "html-jsx",
        description:
          "Convert raw HTML to React-friendly JSX (className, self-closing tags, etc.).",
        keywords: [
          "html to jsx",
          "convert html to react",
          "jsx converter",
          "html to react component",
        ],
        aka: ["HTML to React converter"],
        screenshot: "/screenshots/html-to-jsx.png",
      },
      {
        name: "PHP array ↔ JSON",
        slug: "php-array-to-json",
        appTool: "php-json",
        description:
          "Parse PHP's serialize() format and emit JSON, or go the other way.",
        keywords: [
          "php serialize to json",
          "php array to json",
          "unserialize php",
          "php to json converter",
        ],
        aka: ["PHP unserialize", "PHP serialize to JSON"],
        screenshot: "/screenshots/php-to-json.png",
      },
      {
        name: "SVG → CSS",
        slug: "svg-to-css",
        appTool: "svg-css",
        description:
          "Inline an SVG as a CSS background-image (URL-encoded data URI).",
        keywords: [
          "svg to css",
          "svg to data uri",
          "svg background image",
          "url encode svg",
          "svg to css background",
        ],
        aka: ["SVG to data URI"],
        screenshot: "/screenshots/svg-to-css.png",
      },
      {
        name: "JSON → Code",
        slug: "json-to-code",
        appTool: "json-to-code",
        description:
          "Generate type definitions (TypeScript, Rust, Go, …) from a JSON sample.",
        keywords: [
          "json to typescript",
          "json to go struct",
          "json to rust",
          "generate types from json",
          "json to code",
        ],
        aka: ["JSON to TypeScript", "JSON to Go struct"],
        screenshot: "/screenshots/json-to-code.png",
      },
    ],
  },
  {
    name: "Encode & decode",
    icon: KeyRound,
    tools: [
      {
        name: "Base64 string",
        slug: "base64-encode-decode",
        appTool: "base64-string",
        description: "Encode and decode Base64 in URL-safe and standard alphabets.",
        keywords: [
          "base64 encode",
          "base64 decode",
          "base64 converter",
          "base64 encode decode",
          "base64 offline",
        ],
        aka: ["Base64 encoder", "Base64 decoder"],
        screenshot: "/screenshots/base64.png",
      },
      {
        name: "Base64 image",
        slug: "base64-image",
        appTool: "base64-image",
        description: "Convert images to Base64 data URIs and preview them inline.",
        keywords: [
          "image to base64",
          "base64 to image",
          "base64 image encoder",
          "data uri image",
          "png to base64",
        ],
        aka: ["Image to Base64", "Base64 to image"],
      },
      {
        name: "URL encode / decode",
        slug: "url-encode-decode",
        appTool: "url-encode",
        description: "Percent-encode arbitrary strings or decode them back.",
        keywords: [
          "url encode",
          "url decode",
          "percent encoding",
          "urlencode online",
          "url encoder decoder",
        ],
        aka: ["URL encoder", "Percent-encoding"],
        screenshot: "/screenshots/url-encoder.png",
      },
      {
        name: "URL parser",
        slug: "url-parser",
        appTool: "url-parser",
        description:
          "Break a URL into scheme, host, path, query parameters and fragment.",
        keywords: [
          "url parser",
          "parse url",
          "query string parser",
          "url breakdown",
          "parse query parameters",
        ],
        aka: ["Query string parser"],
        screenshot: "/screenshots/url-parser.png",
      },
      {
        name: "Hex encode / decode",
        slug: "hex-to-text",
        appTool: "hex-ascii",
        description: "Convert text ↔ hexadecimal bytes.",
        keywords: [
          "hex to text",
          "text to hex",
          "hex encode decode",
          "ascii to hex",
          "hex converter",
        ],
        aka: ["Hex to ASCII", "Text to hex"],
        screenshot: "/screenshots/hex-ascii.png",
      },
      {
        name: "HTML entities",
        slug: "html-entity-encode-decode",
        appTool: "html-entity",
        description: "Escape or unescape HTML entities (&amp;, &lt;, &quot;, etc.).",
        keywords: [
          "html entity encode",
          "html entity decode",
          "escape html",
          "unescape html",
          "html entities converter",
        ],
        aka: ["Escape HTML", "Unescape HTML"],
        screenshot: "/screenshots/html-entity.png",
      },
      {
        name: "JWT debugger",
        slug: "jwt-decoder",
        appTool: "jwt-debugger",
        description:
          "Decode header + payload + signature, and verify HS256/384/512 signatures.",
        keywords: [
          "jwt decoder",
          "decode jwt",
          "jwt debugger",
          "verify jwt signature",
          "jwt token decoder",
          "jwt decoder offline",
        ],
        aka: ["JWT debugger", "JSON Web Token decoder", "JWT verifier"],
        screenshot: "/screenshots/jwt-decode.png",
      },
      {
        name: "Backslash escape",
        slug: "backslash-escape",
        appTool: "backslash-escape",
        description:
          "Escape or unescape control characters (tabs, newlines, quotes…).",
        keywords: [
          "backslash escape",
          "escape string",
          "unescape string",
          "escape special characters",
          "string escape tool",
        ],
        aka: ["String escape / unescape"],
        screenshot: "/screenshots/backslash-escape.png",
      },
      {
        name: "Luhn checker",
        slug: "luhn-validator",
        appTool: "luhn-checker",
        description:
          "Validate Luhn-checked numbers (credit cards, IMEI, ID numbers) and propose the correct check digit.",
        keywords: [
          "luhn algorithm checker",
          "validate credit card number",
          "luhn check digit",
          "imei validator",
          "luhn validator",
        ],
        aka: ["Luhn algorithm validator", "Check digit calculator"],
        screenshot: "/screenshots/luhn-checker.png",
      },
      {
        name: "BER-TLV / EMV decoder",
        slug: "tlv-decoder",
        appTool: "tlv-decoder",
        description:
          "Parse EMV chip-card data into a nested tag tree with EMV tag names attached.",
        keywords: [
          "ber-tlv decoder",
          "emv tag decoder",
          "tlv parser",
          "emv tags",
          "ber tlv parser",
        ],
        aka: ["EMV tag parser", "TLV parser"],
        screenshot: "/screenshots/tlv-decoder.png",
      },
      {
        name: "X.509 certificate",
        slug: "x509-certificate-decoder",
        appTool: "x509-decoder",
        description:
          "Decode PEM/DER certificates into issuer, subject, SANs, fingerprints and validity windows.",
        keywords: [
          "x509 decoder",
          "decode certificate",
          "pem decoder",
          "ssl certificate decoder",
          "x509 certificate parser",
        ],
        aka: ["PEM decoder", "SSL certificate decoder"],
        screenshot: "/screenshots/x509-decoder.png",
      },
      {
        name: "Base32 encode / decode",
        slug: "base32",
        appTool: "base32",
        description: "Encode and decode Base32 (RFC 4648) online.",
        keywords: ["base32", "base32 encode", "base32 decode", "rfc 4648"],
        aka: ["Base32 converter"],
      },
      {
        name: "Base58 encode / decode",
        slug: "base58",
        appTool: "base58",
        description: "Encode and decode Base58 (Bitcoin alphabet) online.",
        keywords: ["base58", "base58 encode", "base58 decode", "bitcoin base58"],
        aka: ["Base58 converter"],
      },
      {
        name: "Gzip compress / decompress",
        slug: "gzip",
        appTool: "gzip",
        description: "Gzip-compress text to Base64 and decompress it back, offline.",
        keywords: ["gzip", "gzip compress", "gzip decompress", "gunzip online"],
        aka: ["Gzip tool", "Gunzip"],
      },
    ],
  },
  {
    name: "Convert",
    icon: Repeat,
    tools: [
      {
        name: "Number base",
        slug: "number-base-converter",
        appTool: "number-base",
        description:
          "Convert between binary, octal, decimal, hex and a custom base (2–36).",
        keywords: [
          "number base converter",
          "binary to decimal",
          "hex to decimal",
          "decimal to binary",
          "base converter",
        ],
        aka: ["Binary/hex/decimal converter"],
        screenshot: "/screenshots/number-base.png",
      },
      {
        name: "Unix time",
        slug: "unix-timestamp-converter",
        appTool: "unix-time",
        description:
          "Convert between epochs (s / ms / µs / ns) and ISO / RFC 2822 / human dates.",
        keywords: [
          "unix timestamp converter",
          "epoch converter",
          "timestamp to date",
          "epoch to date",
          "unix time converter",
        ],
        aka: ["Epoch converter", "Timestamp converter"],
        screenshot: "/screenshots/unix-time.png",
      },
      {
        name: "Cron parser",
        slug: "cron-expression-parser",
        appTool: "cron-parser",
        description: "Explain a cron expression in English and preview the next runs.",
        keywords: [
          "cron parser",
          "cron expression",
          "explain cron",
          "crontab generator",
          "cron next run",
        ],
        aka: ["Crontab explainer"],
        screenshot: "/screenshots/cron-parser.png",
      },
      {
        name: "Case converter",
        slug: "case-converter",
        appTool: "case-converter",
        description:
          "Re-case identifiers to camelCase, PascalCase, snake_case, kebab-case, CONSTANT, Title and more.",
        keywords: [
          "case converter",
          "camelcase converter",
          "snake case converter",
          "kebab case",
          "convert text case",
        ],
        aka: ["camelCase / snake_case converter"],
        screenshot: "/screenshots/case-converter.png",
      },
      {
        name: "Color converter",
        slug: "color-converter",
        appTool: "color-converter",
        description:
          "Convert HEX (incl. alpha), RGB(A), HSL(A), HSB, HWB and CMYK with a built-in picker.",
        keywords: [
          "color converter",
          "hex to rgb",
          "rgb to hex",
          "hsl converter",
          "cmyk converter",
        ],
        aka: ["HEX/RGB/HSL converter"],
        screenshot: "/screenshots/color-converter.png",
      },
      {
        name: "cURL → code",
        slug: "curl-to-code",
        appTool: "curl-to-code",
        description:
          "Turn a curl command into idiomatic JavaScript / Python / Go / Rust HTTP code.",
        keywords: [
          "curl to code",
          "curl to python",
          "curl to javascript",
          "convert curl command",
          "curl to go",
        ],
        aka: ["curl to Python/JS/Go"],
        screenshot: "/screenshots/curl-to-code.png",
      },
      {
        name: "chmod calculator",
        slug: "chmod-calculator",
        appTool: "chmod-calculator",
        description: "Convert Unix file permissions between octal and symbolic notation.",
        keywords: ["chmod calculator", "octal permissions", "symbolic permissions", "unix file permissions"],
        aka: ["File permission calculator"],
      },
      {
        name: "TOML ↔ JSON / YAML",
        slug: "toml-converter",
        appTool: "toml-convert",
        description: "Convert between TOML, JSON, and YAML configuration formats.",
        keywords: ["toml to json", "json to toml", "toml to yaml", "toml converter"],
        aka: ["TOML converter"],
      },
      {
        name: "HTML to Markdown",
        slug: "html-to-markdown",
        appTool: "html-markdown",
        description: "Convert HTML into clean Markdown.",
        keywords: ["html to markdown", "convert html to markdown", "html markdown converter"],
        aka: ["HTML → Markdown converter"],
      },
      {
        name: "docker run to docker-compose",
        slug: "docker-run-to-compose",
        appTool: "docker-compose",
        description: "Convert a docker run command into a docker-compose YAML file.",
        keywords: ["docker run to compose", "docker run to docker-compose", "compose converter"],
        aka: ["docker-compose converter"],
      },
      {
        name: "CIDR / subnet calculator",
        slug: "cidr-calculator",
        appTool: "cidr-calculator",
        description: "Parse an IPv4 or IPv6 CIDR block into network, broadcast, range and host counts.",
        keywords: ["cidr calculator", "subnet calculator", "ip subnet", "cidr to range", "netmask calculator"],
        aka: ["Subnet calculator", "IP calculator"],
      },
    ],
  },
  {
    name: "Generate",
    icon: Sparkles,
    tools: [
      {
        name: "UUID / ULID / Nano ID",
        slug: "uuid-generator",
        appTool: "uuid-generator",
        description:
          "Generate UUID v4, UUID v7, ULID or Nano ID — single or batches, optionally lowercased.",
        keywords: [
          "uuid generator",
          "generate uuid",
          "uuid v4 generator",
          "uuid v7",
          "ulid generator",
          "nano id generator",
        ],
        aka: ["GUID generator", "ULID generator", "Nano ID generator"],
        screenshot: "/screenshots/id-generator.png",
      },
      {
        name: "Hash (MD5 → SHA-512)",
        slug: "hash-generator",
        appTool: "hash-generator",
        description:
          "Compute MD5, SHA-1, SHA-256, SHA-384 and SHA-512 in one shot.",
        keywords: [
          "hash generator",
          "md5 generator",
          "sha256 generator",
          "sha512 hash",
          "generate hash online",
        ],
        aka: ["MD5 / SHA-256 generator"],
        screenshot: "/screenshots/hash-generator.png",
      },
      {
        name: "HMAC",
        slug: "hmac-generator",
        appTool: "hash-generator",
        description: "Keyed HMAC with the same set of algorithms.",
        keywords: [
          "hmac generator",
          "hmac sha256",
          "generate hmac",
          "keyed hash",
          "hmac calculator",
        ],
        aka: ["HMAC-SHA256 calculator"],
        screenshot: "/screenshots/hmac-generator.png",
      },
      {
        name: "Random string",
        slug: "random-string-generator",
        appTool: "random-string",
        description:
          "Crypto-grade random strings with selectable character classes and length.",
        keywords: [
          "random string generator",
          "password generator",
          "secure random string",
          "random token generator",
        ],
        aka: ["Password generator", "Random token generator"],
        screenshot: "/screenshots/random-string.png",
      },
      {
        name: "Lorem ipsum",
        slug: "lorem-ipsum-generator",
        appTool: "lorem-ipsum",
        description: "Generate placeholder words or paragraphs.",
        keywords: [
          "lorem ipsum generator",
          "placeholder text generator",
          "dummy text",
          "filler text generator",
        ],
        aka: ["Placeholder text generator"],
        screenshot: "/screenshots/lorem-ipsum.png",
      },
      {
        name: "QR code",
        slug: "qr-code-generator",
        appTool: "qr-code",
        description: "Render a QR code as SVG (downloadable) at multiple resolutions.",
        keywords: [
          "qr code generator",
          "generate qr code",
          "qr code svg",
          "free qr code generator",
          "qr code maker",
        ],
        aka: ["QR code maker"],
        screenshot: "/screenshots/qr-code.png",
      },
      {
        name: "X.509 certificate generator",
        slug: "self-signed-certificate-generator",
        appTool: "x509-generator",
        description: "Mint test self-signed certificates with custom SANs and validity.",
        keywords: [
          "self signed certificate generator",
          "generate test certificate",
          "create self signed cert",
          "x509 certificate generator",
        ],
        aka: ["Self-signed cert generator"],
      },
      {
        name: "Test credit card numbers",
        slug: "test-credit-card-generator",
        appTool: "credit-card-generator",
        description:
          "Generate Luhn-valid TEST card numbers across Visa, Mastercard, Amex, Discover, JCB, Diners and UnionPay.",
        keywords: [
          "test credit card numbers",
          "fake credit card generator",
          "dummy card numbers",
          "luhn valid card numbers",
          "test card generator",
        ],
        aka: ["Fake (test) card number generator"],
        screenshot: "/screenshots/card-generator.png",
      },
    ],
  },
  {
    name: "Inspect & preview",
    icon: Eye,
    tools: [
      {
        name: "RegExp tester",
        slug: "regex-tester",
        appTool: "regexp-tester",
        description:
          "Live-test and replace with regex; shows captures and match offsets.",
        keywords: [
          "regex tester",
          "regular expression tester",
          "test regex",
          "regex debugger",
          "regexp online",
        ],
        aka: ["Regular expression tester", "Regex debugger"],
        screenshot: "/screenshots/regexp-tester.png",
      },
      {
        name: "Markdown preview",
        slug: "markdown-preview",
        appTool: "markdown-preview",
        description: "Side-by-side rendered preview with GitHub-flavoured Markdown.",
        keywords: [
          "markdown preview",
          "markdown editor",
          "render markdown",
          "github flavored markdown",
          "markdown viewer",
        ],
        aka: ["Markdown editor", "Markdown viewer"],
        screenshot: "/screenshots/markdown-preview.png",
      },
      {
        name: "HTML preview",
        slug: "html-preview",
        appTool: "html-preview",
        description: "Render arbitrary HTML in a sandboxed iframe next to the source.",
        keywords: [
          "html preview",
          "render html",
          "html viewer",
          "html sandbox",
          "live html preview",
        ],
        aka: ["Live HTML viewer"],
      },
      {
        name: "HTTP client",
        slug: "http-client",
        description:
          "Import a curl command, edit headers, query and body, send the request and inspect the response — offline-first, runs locally.",
        keywords: [
          "http client",
          "rest client",
          "api client",
          "send http request",
          "curl to request",
          "postman alternative",
        ],
        aka: ["REST client", "API tester", "Postman alternative"],
        // Screenshot not yet available.
      },
      {
        name: "X.509 inspector",
        slug: "x509-inspector",
        appTool: "x509-decoder",
        description:
          "Tree view of a certificate's fields, extensions and signature chain.",
        keywords: [
          "x509 inspector",
          "certificate viewer",
          "inspect certificate",
          "certificate tree view",
          "view ssl certificate",
        ],
        aka: ["Certificate viewer"],
        screenshot: "/screenshots/x509-decoder.png",
      },
      {
        name: "QR reader",
        slug: "qr-code-reader",
        appTool: "qr-code",
        description: "Drop a QR image and read the encoded payload.",
        keywords: [
          "qr code reader",
          "scan qr code",
          "decode qr code",
          "read qr image",
          "qr code scanner",
        ],
        aka: ["QR code scanner"],
      },
      {
        name: "String inspector",
        slug: "string-inspector",
        appTool: "string-inspector",
        description: "Character, byte, word and line counts; codepoint breakdown.",
        keywords: [
          "string inspector",
          "character count",
          "byte count",
          "string length",
          "unicode codepoints",
        ],
        aka: ["Character / byte counter"],
        screenshot: "/screenshots/string-inspector.png",
      },
      {
        name: "ID inspector",
        slug: "id-inspector",
        appTool: "uuid-generator",
        description:
          "Detect the kind, version and variant of an ID (UUID, ULID, Nano ID, etc.).",
        keywords: [
          "id inspector",
          "detect uuid version",
          "identify ulid",
          "inspect id",
          "uuid version checker",
        ],
        aka: ["UUID version detector"],
        screenshot: "/screenshots/id-inspector.png",
      },
    ],
  },
  {
    name: "Cryptography",
    icon: ShieldCheck,
    tools: [
      {
        name: "Generate PGP key pair",
        slug: "pgp-key-generator",
        appTool: "pgp-keygen",
        description:
          "Mint an Ed25519 + Curve25519 OpenPGP key pair, ASCII-armored, with an optional passphrase.",
        keywords: [
          "pgp key generator",
          "generate pgp key pair",
          "openpgp key generator",
          "gpg key generator",
          "ed25519 pgp key",
        ],
        aka: ["OpenPGP / GPG key generator"],
        screenshot: "/screenshots/pgp-keygen.png",
      },
      {
        name: "PGP encrypt",
        slug: "pgp-encrypt",
        appTool: "pgp-encrypt",
        description:
          "Encrypt a message to a recipient's OpenPGP public key (SEIPDv1 / AES-256).",
        keywords: [
          "pgp encrypt",
          "encrypt message pgp",
          "openpgp encrypt online",
          "gpg encrypt",
          "pgp encryption tool",
        ],
        aka: ["OpenPGP / GPG encrypt"],
        screenshot: "/screenshots/pgp-encrypt.png",
      },
      {
        name: "PGP decrypt",
        slug: "pgp-decrypt",
        appTool: "pgp-decrypt",
        description: "Decrypt an ASCII-armored PGP message with your private key.",
        keywords: [
          "pgp decrypt",
          "decrypt pgp message",
          "openpgp decrypt",
          "gpg decrypt",
          "decrypt pgp online",
        ],
        aka: ["OpenPGP / GPG decrypt"],
        screenshot: "/screenshots/pgp-decrypt.png",
      },
      {
        name: "PGP sign",
        slug: "pgp-sign",
        appTool: "pgp-sign",
        description:
          "Produce a detached, text-normalized OpenPGP signature over a message.",
        keywords: [
          "pgp sign",
          "sign message pgp",
          "detached signature",
          "openpgp sign",
          "gpg sign message",
        ],
        aka: ["OpenPGP detached signature"],
        screenshot: "/screenshots/pgp-sign.png",
      },
      {
        name: "PGP verify",
        slug: "pgp-verify",
        appTool: "pgp-verify",
        description:
          "Verify a detached OpenPGP signature against the signer's public key.",
        keywords: [
          "pgp verify",
          "verify pgp signature",
          "verify openpgp signature",
          "gpg verify",
          "check pgp signature",
        ],
        aka: ["OpenPGP signature verifier"],
        screenshot: "/screenshots/pgp-verify.png",
      },
      {
        name: "PGP encrypt and sign",
        slug: "pgp-encrypt-and-sign",
        appTool: "pgp-encrypt-sign",
        description:
          "Encrypt to a recipient and sign with your key in one inline-signed message.",
        keywords: [
          "pgp encrypt and sign",
          "encrypt and sign message",
          "openpgp sign and encrypt",
          "gpg encrypt sign",
        ],
        aka: ["OpenPGP sign + encrypt"],
        screenshot: "/screenshots/pgp-encrypt-sign.png",
      },
      {
        name: "PGP decrypt and verify",
        slug: "pgp-decrypt-and-verify",
        appTool: "pgp-decrypt-verify",
        description:
          "Decrypt an inline-signed PGP message and verify the embedded signature in one step.",
        keywords: [
          "pgp decrypt and verify",
          "decrypt and verify message",
          "openpgp decrypt verify",
          "gpg decrypt verify",
        ],
        aka: ["OpenPGP decrypt + verify"],
        screenshot: "/screenshots/pgp-decrypt-verify.png",
      },
      {
        name: "Password hash (bcrypt / Argon2)",
        slug: "password-hash",
        appTool: "password-hash",
        description: "Hash and verify passwords with bcrypt or Argon2, fully offline.",
        keywords: ["bcrypt", "argon2", "password hash", "bcrypt generator", "verify password hash"],
        aka: ["bcrypt generator", "Argon2 hash"],
      },
      {
        name: "AES encrypt / decrypt",
        slug: "aes-encrypt-decrypt",
        appTool: "aes-encrypt",
        description: "Password-based AES-256-GCM text encryption and decryption.",
        keywords: ["aes encrypt", "aes decrypt", "aes-256-gcm", "encrypt text online", "symmetric encryption"],
        aka: ["AES text encryption"],
      },
      {
        name: "TOTP / 2FA authenticator",
        slug: "totp-generator",
        appTool: "totp",
        description: "Generate time-based one-time passwords (RFC 6238) and otpauth QR codes offline.",
        keywords: ["totp generator", "2fa code", "authenticator", "one time password", "otpauth qr"],
        aka: ["2FA generator", "Authenticator app"],
      },
      {
        name: "JWT signer",
        slug: "jwt-signer",
        appTool: "jwt-signer",
        description: "Sign a JSON Web Token with HS256/384/512.",
        keywords: ["jwt signer", "sign jwt", "create jwt", "jwt encoder", "hs256 jwt"],
        aka: ["JWT encoder", "JWT generator"],
      },
    ],
  },
  {
    name: "Text",
    icon: Type,
    tools: [
      {
        name: "Text diff",
        slug: "text-diff",
        appTool: "text-diff",
        description:
          "Line-by-line diff with optional JSON / XML normalisation and key sorting.",
        keywords: [
          "text diff",
          "compare text",
          "diff checker",
          "text comparison tool",
          "json diff",
        ],
        aka: ["Diff checker", "Compare text"],
        screenshot: "/screenshots/text-diff-checker.png",
      },
      {
        name: "Line sort / dedupe / trim",
        slug: "line-sort-dedupe",
        appTool: "line-tools",
        description: "Sort, reverse, dedupe and trim lines in one pass.",
        keywords: [
          "sort lines",
          "remove duplicate lines",
          "dedupe text",
          "trim lines",
          "line sorter",
        ],
        aka: ["Remove duplicate lines", "Line sorter"],
        screenshot: "/screenshots/line-tools.png",
      },
      {
        name: "CSS / SCSS / Less beautify",
        slug: "css-formatter",
        appTool: "css-beautify",
        description: "Beautify or minify CSS, SCSS and Less from one input.",
        keywords: [
          "css formatter",
          "css beautifier",
          "scss formatter",
          "less formatter",
          "minify css",
        ],
        aka: ["CSS beautifier", "SCSS / Less formatter"],
        screenshot: "/screenshots/css-formatter.png",
      },
      {
        name: "HTML beautify / minify",
        slug: "html-formatter",
        appTool: "html-beautify",
        description: "Re-indent HTML or strip whitespace, comment-preserving.",
        keywords: [
          "html formatter",
          "html beautifier",
          "minify html",
          "format html",
          "html minifier",
        ],
        aka: ["HTML beautifier", "HTML minifier"],
        screenshot: "/screenshots/html-formatter.png",
      },
      {
        name: "XML beautify / minify",
        slug: "xml-beautify-minify",
        appTool: "xml-beautify",
        description: "Re-indent or compact XML, comment-aware.",
        keywords: [
          "xml beautifier",
          "format xml",
          "minify xml",
          "xml pretty print",
          "xml minifier",
        ],
        aka: ["XML pretty print", "XML minifier"],
      },
      {
        name: "JS minify",
        slug: "js-minifier",
        appTool: "js-minify",
        description: "Quickly minify JavaScript snippets without setting up a bundler.",
        keywords: [
          "javascript minifier",
          "minify js",
          "js compressor",
          "minify javascript online",
          "js minifier",
        ],
        aka: ["JavaScript compressor"],
      },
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
