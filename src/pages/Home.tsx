import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  Apple,
  MonitorDown,
  Terminal,
  Command,
  WifiOff,
  Check,
  ArrowRight,
  Globe,
} from "lucide-react";
import { TOOL_CATEGORIES, FEATURES } from "../data";
import {
  GITHUB_URL,
  GithubMark,
  HexMark,
  Pill,
  RELEASES_URL,
  TOOL_COUNT,
  WEB_APP_PATH,
} from "../lib/shared";
import { homeMeta, toolPath } from "../lib/seo";
import { useHead } from "../lib/useHead";

export function Home() {
  useHead(homeMeta());
  return (
    <>
      <Hero />
      <Features />
      <Tools />
      <Pricing />
      <Download />
    </>
  );
}

const JSON_LINES: ReactNode[] = [
  <>
    <span className="text-fg-subtle">{"{"}</span>
  </>,
  <>
    {"  "}
    <span className="text-[oklch(72%_0.13_240)]">"name"</span>
    <span className="text-fg-subtle">: </span>
    <span className="text-accent">"hexkit"</span>
    <span className="text-fg-subtle">,</span>
  </>,
  <>
    {"  "}
    <span className="text-[oklch(72%_0.13_240)]">"offline"</span>
    <span className="text-fg-subtle">: </span>
    <span className="text-[oklch(78%_0.15_150)]">true</span>
    <span className="text-fg-subtle">,</span>
  </>,
  <>
    {"  "}
    <span className="text-[oklch(72%_0.13_240)]">"tools"</span>
    <span className="text-fg-subtle">: </span>
    <span className="text-[oklch(80%_0.12_90)]">50</span>
    <span className="text-fg-subtle">,</span>
  </>,
  <>
    {"  "}
    <span className="text-[oklch(72%_0.13_240)]">"tracking"</span>
    <span className="text-fg-subtle">: </span>
    <span className="text-[oklch(70%_0.02_90)]">null</span>
  </>,
  <>
    <span className="text-fg-subtle">{"}"}</span>
  </>,
];

function AppMock() {
  return (
    <div className="grain overflow-hidden rounded-card border border-border bg-surface/80 shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[oklch(65%_0.18_25)]" />
        <span className="h-3 w-3 rounded-full bg-[oklch(80%_0.14_85)]" />
        <span className="h-3 w-3 rounded-full bg-[oklch(75%_0.15_150)]" />
        <span className="ml-3 font-mono text-xs text-fg-subtle">
          JSON formatter
        </span>
      </div>
      <div className="grid grid-cols-[120px_1fr] text-sm">
        <aside className="hidden border-r border-border p-3 sm:block">
          {["JSON", "JWT", "Base64", "UUID", "Hash", "RegExp"].map((t, i) => (
            <div
              key={t}
              className={`rounded-md px-2.5 py-1.5 font-mono text-xs ${
                i === 0 ? "bg-accent/15 text-accent" : "text-fg-subtle"
              }`}
            >
              {t}
            </div>
          ))}
        </aside>
        <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
          <code>
            {JSON_LINES.map((line, i) => (
              <div key={i} className="flex gap-4">
                <span className="select-none text-fg-subtle/50">{i + 1}</span>
                <span>{line}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-5 pb-20 pt-16 sm:pt-24"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Pill>
            <WifiOff className="h-3.5 w-3.5 text-accent" />
            100% offline · no account
          </Pill>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            The developer toolbox
            <br />
            that never <span className="text-accent">phones home</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-fg-muted">
            {TOOL_COUNT} everyday utilities — JSON, JWT, hashing, converters,
            generators and more — in one fast desktop app. Everything runs
            locally, so your tokens and payloads stay yours.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={RELEASES_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-medium text-accent-fg transition-colors hover:bg-accent-hover"
            >
              <Apple className="h-4.5 w-4.5" />
              Download for free
            </a>
            <a
              href={WEB_APP_PATH}
              className="flex items-center gap-2 rounded-xl border border-border px-5 py-3 font-medium text-fg transition-colors hover:border-border-strong"
            >
              <Globe className="h-4.5 w-4.5 text-accent" />
              Free online version
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl border border-border px-5 py-3 font-medium text-fg transition-colors hover:border-border-strong"
            >
              <GithubMark className="h-4.5 w-4.5" />
              View source
            </a>
          </div>
          <p className="mt-4 font-mono text-xs text-fg-subtle">
            macOS · Windows · Linux — free for personal use
          </p>
        </div>
        <AppMock />
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-20">
      <div className="max-w-2xl">
        <p className="font-mono text-sm text-accent">// why hexkit</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Built for focused, private work.
        </h2>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => (
          <article
            key={f.title}
            className={`grain group rounded-card border border-border bg-surface/50 p-6 transition-colors hover:border-border-strong hover:bg-surface ${
              f.span
                ? "md:col-span-2 lg:row-span-2 lg:flex lg:flex-col lg:justify-between"
                : ""
            }`}
          >
            <h3
              className={`font-display font-semibold tracking-tight ${
                f.span ? "text-2xl" : "text-lg"
              }`}
            >
              {f.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-fg-muted">
              {f.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Tools() {
  return (
    <section id="tools" className="mx-auto max-w-6xl px-5 py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="font-mono text-sm text-accent">// the toolbox</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {TOOL_COUNT} tools, one window.
          </h2>
        </div>
        <p className="text-sm text-fg-muted">
          Smart detection picks the right one as you paste.
        </p>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TOOL_CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <div
              key={cat.name}
              className="rounded-card border border-border bg-surface/40 p-5"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/12 text-accent">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <h3 className="font-display font-semibold tracking-tight">
                  {cat.name}
                </h3>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {cat.tools.map((t) => (
                  <li key={t.slug}>
                    <Link
                      to={toolPath(t.slug)}
                      className="block rounded-md border border-border/70 bg-surface-2/40 px-2.5 py-1 font-mono text-xs text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
                    >
                      {t.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

interface Plan {
  name: string;
  price: string;
  cadence?: string;
  blurb: string;
  features: string[];
  cta: string;
  href: string;
  featured?: boolean;
  disabled?: boolean;
}

const PLANS: Plan[] = [
  {
    name: "Personal",
    price: "Free",
    blurb: "For your own machine and hobby projects, forever.",
    features: [
      `All ${TOOL_COUNT} tools`,
      "Offline, no account",
      "Light & dark themes",
      "Command palette & smart detection",
    ],
    cta: "Download",
    href: RELEASES_URL,
    featured: true,
  },
  {
    name: "Pro",
    price: "Coming soon",
    blurb: "For commercial use and power-user workflows.",
    features: [
      "Everything in Personal",
      "Commercial-use license",
      "Multi-tab workspaces",
      "Raycast extension",
      "Priority updates",
    ],
    cta: "Notify me",
    href: GITHUB_URL,
    disabled: true,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-5xl px-5 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-sm text-accent">// pricing</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Free for personal use.
        </h2>
        <p className="mt-3 text-fg-muted">
          Commercial use and advanced workflows will be part of a future Pro
          license. The core toolbox stays free for individuals.
        </p>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`grain relative flex flex-col rounded-card border p-7 ${
              plan.featured
                ? "border-accent/40 bg-surface"
                : "border-border bg-surface/40"
            }`}
          >
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-xl font-semibold tracking-tight">
                {plan.name}
              </h3>
              <span
                className={`font-mono text-sm ${
                  plan.featured ? "text-accent" : "text-fg-subtle"
                }`}
              >
                {plan.price}
              </span>
            </div>
            <p className="mt-2 text-sm text-fg-muted">{plan.blurb}</p>
            <ul className="mt-6 flex-1 space-y-3">
              {plan.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span className="text-fg-muted">{feat}</span>
                </li>
              ))}
            </ul>
            <a
              href={plan.href}
              target="_blank"
              rel="noreferrer"
              aria-disabled={plan.disabled}
              className={`mt-7 flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-medium transition-colors ${
                plan.featured
                  ? "bg-accent text-accent-fg hover:bg-accent-hover"
                  : "border border-border text-fg hover:border-border-strong"
              }`}
            >
              {plan.cta}
              {!plan.disabled && <ArrowRight className="h-4 w-4" />}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

function Download() {
  return (
    <section id="download" className="mx-auto max-w-6xl px-5 py-20">
      <div className="grain overflow-hidden rounded-[1.75rem] border border-border bg-surface/60 px-6 py-14 text-center sm:px-12">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/15 text-accent">
          <HexMark className="h-8 w-8" />
        </span>
        <h2 className="mx-auto mt-6 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Keep your tools close and your data closer.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-fg-muted">
          Grab a signed build for your platform, or build it yourself from
          source. No sign-up required.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={RELEASES_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-medium text-accent-fg transition-colors hover:bg-accent-hover"
          >
            <MonitorDown className="h-4.5 w-4.5" />
            Download latest release
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-xl border border-border px-5 py-3 font-medium text-fg transition-colors hover:border-border-strong"
          >
            <Terminal className="h-4.5 w-4.5" />
            Build from source
          </a>
        </div>
        <p className="mt-6 flex items-center justify-center gap-2 font-mono text-xs text-fg-subtle">
          <Command className="h-3.5 w-3.5" />
          Tip: press the command palette key to open any tool instantly.
        </p>
      </div>
      <CliCard />
    </section>
  );
}

function CliCard() {
  return (
    <div className="mt-6 grid gap-6 rounded-card border border-border bg-surface/40 px-6 py-8 sm:px-10 lg:grid-cols-[1fr_1.1fr]">
      <div>
        <p className="font-mono text-sm text-accent">// command line</p>
        <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">
          A `hexkit` you can pipe into.
        </h3>
        <p className="mt-3 text-fg-muted">
          The same tools that run in the app are exposed as a single CLI binary,
          so you can script JSON pretty-prints, generate hashes from a Makefile,
          or wire the{" "}
          <a
            className="text-fg underline decoration-fg-subtle decoration-dotted underline-offset-4 hover:decoration-fg"
            href={`${GITHUB_URL}/tree/main`}
            target="_blank"
            rel="noreferrer"
          >
            Raycast extension
          </a>{" "}
          to it.
        </p>
        <a
          href={`${RELEASES_URL}/latest`}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-lg border border-border px-3.5 py-2 text-sm font-medium text-fg transition-colors hover:border-border-strong"
        >
          <MonitorDown className="h-4 w-4" />
          Download <code className="font-mono">hexkit-cli</code> archive
        </a>
      </div>
      <div className="space-y-4">
        <CliInstallStep
          n={1}
          title="Install from inside the app"
          body="Open Hexkit → the menu offers Install Command Line Tools…, and a banner prompts on first launch. The app ships the CLI alongside it, so no extra download is needed."
        />
        <CliInstallStep
          n={2}
          title="Or install with cargo"
          codeBlock={`cargo install --git ${GITHUB_URL} hexkit-cli`}
          body="Builds and installs to ~/.cargo/bin/hexkit."
        />
        <CliInstallStep
          n={3}
          title="Or grab the standalone archive"
          codeBlock="tar -xzf hexkit-cli-*.tar.gz && mv hexkit /usr/local/bin/"
          body="Each GitHub release attaches a hexkit-cli-<platform>.tar.gz (Linux/macOS) or .zip (Windows) with SHA-256 checksums."
        />
      </div>
    </div>
  );
}

function CliInstallStep({
  n,
  title,
  body,
  codeBlock,
}: {
  n: number;
  title: string;
  body: string;
  codeBlock?: string;
}) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent/15 font-mono text-xs text-accent">
        {n}
      </span>
      <div className="min-w-0">
        <h4 className="font-display text-sm font-semibold tracking-tight">
          {title}
        </h4>
        <p className="mt-1 text-sm text-fg-muted">{body}</p>
        {codeBlock && (
          <pre className="mt-2 overflow-x-auto rounded-md bg-surface-2/60 px-3 py-2 font-mono text-xs text-fg">
            <code>{codeBlock}</code>
          </pre>
        )}
      </div>
    </div>
  );
}
