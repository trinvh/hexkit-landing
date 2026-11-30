import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  Command,
  Image as ImageIcon,
  MonitorDown,
  WifiOff,
} from "lucide-react";
import {
  buildToolSeo,
  RELEASES_URL,
  toolEntryBySlug,
  TOOLS_PATH,
  type ToolSeo,
} from "../lib/seo";
import { useHead } from "../lib/useHead";
import { Pill } from "../lib/shared";
import { ToolEmbed } from "../components/ToolEmbed";

export function ToolPage() {
  const { slug = "" } = useParams();
  const entry = toolEntryBySlug(slug);
  if (!entry) return <NotFound />;
  return <ToolPageView seo={buildToolSeo(entry)} />;
}

function ToolPageView({ seo }: { seo: ToolSeo }) {
  useHead(seo);
  const { tool, category } = seo;
  const Icon = category.icon;
  // With a live embed, the tool itself is the hero; the screenshot moves down.
  const live = Boolean(tool.appTool);

  return (
    <article className="mx-auto max-w-5xl px-5 py-10 lg:py-14">
      <Breadcrumb name={tool.name} category={category.name} />

      <header
        className={
          live
            ? "mt-6"
            : "mt-6 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]"
        }
      >
        <div>
          <Pill>
            <Icon className="h-3.5 w-3.5 text-accent" />
            {category.name}
          </Pill>
          <h1
            className={
              live
                ? "mt-4 font-display text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl"
                : "mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl"
            }
          >
            {tool.name}
          </h1>
          <p
            className={
              live
                ? "mt-3 max-w-3xl text-fg-muted"
                : "mt-4 max-w-xl text-lg text-fg-muted"
            }
          >
            {tool.description}
          </p>
          {tool.aka && tool.aka.length > 0 && (
            <p className="mt-3 text-sm text-fg-subtle">
              Also known as: {tool.aka.join(", ")}.
            </p>
          )}
          {!live && <Cta name={tool.name} />}
        </div>
        {!live && <Screenshot tool={seo.tool} />}
      </header>

      {tool.appTool && (
        <>
          <ToolEmbed appTool={tool.appTool} name={tool.name} />
          <Cta name={tool.name} />
        </>
      )}

      <Section title="What it does" eyebrow="// overview">
        <div className="max-w-3xl space-y-4 text-fg-muted">
          {seo.intro.map((para, i) => (
            <p key={i} className="leading-relaxed">
              {para}
            </p>
          ))}
        </div>
      </Section>

      {live && tool.screenshot && (
        <Section title="In the desktop app" eyebrow="// offline">
          <Screenshot tool={seo.tool} lazy />
        </Section>
      )}

      <Section title={`How to use ${tool.name}`} eyebrow="// steps">
        <ol className="max-w-3xl space-y-4">
          {seo.howTo.map((step, i) => (
            <li key={i} className="flex gap-4">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent/15 font-mono text-sm text-accent">
                {i + 1}
              </span>
              <p className="pt-0.5 leading-relaxed text-fg-muted">{step}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 flex items-center gap-2 font-mono text-xs text-fg-subtle">
          <Command className="h-3.5 w-3.5" />
          Tip: the command palette opens any tool in one keystroke.
        </p>
      </Section>

      <Section title="Frequently asked questions" eyebrow="// faq">
        <dl className="max-w-3xl space-y-5">
          {seo.faq.map((item) => (
            <div
              key={item.q}
              className="rounded-card border border-border bg-surface/40 p-5"
            >
              <dt className="font-display font-semibold tracking-tight">
                {item.q}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-fg-muted">
                {item.a}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Related tools" eyebrow="// keep going">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {seo.related.map((rel) => (
            <Link
              key={rel.path}
              to={rel.path}
              className="group flex items-center justify-between gap-2 rounded-card border border-border bg-surface/40 px-4 py-3 text-sm transition-colors hover:border-border-strong hover:bg-surface"
            >
              <span className="font-medium text-fg">{rel.name}</span>
              <ChevronRight className="h-4 w-4 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
            </Link>
          ))}
        </div>
      </Section>

      <BottomCta name={tool.name} />
    </article>
  );
}

function Cta({ name }: { name: string }) {
  return (
    <>
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <a
          href={RELEASES_URL}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-medium text-accent-fg transition-colors hover:bg-accent-hover"
        >
          <MonitorDown className="h-4.5 w-4.5" />
          Get {name} free
        </a>
        <Link
          to={TOOLS_PATH}
          className="flex items-center gap-2 rounded-xl border border-border px-5 py-3 font-medium text-fg transition-colors hover:border-border-strong"
        >
          All tools
        </Link>
      </div>
      <p className="mt-4 flex items-center gap-2 font-mono text-xs text-fg-subtle">
        <WifiOff className="h-3.5 w-3.5 text-accent" />
        100% offline · macOS, Windows & Linux · free for personal use
      </p>
    </>
  );
}

function Breadcrumb({ name, category }: { name: string; category: string }) {
  return (
    <nav aria-label="Breadcrumb" className="font-mono text-xs text-fg-subtle">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link to="/" className="transition-colors hover:text-fg">
            Home
          </Link>
        </li>
        <ChevronRight className="h-3 w-3" aria-hidden />
        <li>
          <Link to={TOOLS_PATH} className="transition-colors hover:text-fg">
            Tools
          </Link>
        </li>
        <ChevronRight className="h-3 w-3" aria-hidden />
        <li className="text-fg-muted" aria-current="page">
          {name}
        </li>
        <li className="sr-only">in {category}</li>
      </ol>
    </nav>
  );
}

function Screenshot({
  tool,
  lazy = false,
}: {
  tool: ToolSeo["tool"];
  /** Below the fold (pages with a live embed): don't compete with the page. */
  lazy?: boolean;
}) {
  if (tool.screenshot) {
    return (
      <div className="grain overflow-hidden rounded-card border border-border bg-canvas shadow-2xl shadow-black/40">
        <img
          src={tool.screenshot}
          alt={`${tool.name} running in Hexkit`}
          width={1280}
          height={720}
          loading={lazy ? "lazy" : "eager"}
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
      </div>
    );
  }
  return (
    <div className="grain flex aspect-[16/10] flex-col items-center justify-center gap-2 rounded-card border border-border bg-surface-2/40 text-fg-subtle">
      <ImageIcon className="h-8 w-8" />
      <p className="font-mono text-xs uppercase tracking-wider">
        Screenshot coming soon
      </p>
    </div>
  );
}

function Section({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-14">
      <p className="font-mono text-sm text-accent">{eyebrow}</p>
      <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function BottomCta({ name }: { name: string }) {
  return (
    <section className="mt-16">
      <div className="grain overflow-hidden rounded-[1.5rem] border border-border bg-surface/60 px-6 py-12 text-center sm:px-12">
        <h2 className="mx-auto max-w-2xl font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          Use {name} without sending your data anywhere.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-fg-muted">
          {name} ships inside Hexkit — a free, offline developer toolbox for
          macOS, Windows and Linux. No account, no uploads.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={RELEASES_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-medium text-accent-fg transition-colors hover:bg-accent-hover"
          >
            <MonitorDown className="h-4.5 w-4.5" />
            Download Hexkit
          </a>
          <Link
            to="/#features"
            className="flex items-center gap-2 rounded-xl border border-border px-5 py-3 font-medium text-fg transition-colors hover:border-border-strong"
          >
            Why Hexkit
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function NotFound() {
  useHead({
    title: "Tool not found | Hexkit",
    description:
      "That tool doesn't exist. Browse the full Hexkit toolbox instead.",
    canonical: "https://hexkit.apps.trinvh.com/tools",
    ogImage: "https://hexkit.apps.trinvh.com/screenshots/json-formatter.png",
    ogType: "website",
    jsonLd: [],
  });
  return (
    <section className="mx-auto max-w-3xl px-5 py-24 text-center">
      <p className="font-mono text-sm text-accent">// 404</p>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">
        That tool doesn't exist.
      </h1>
      <p className="mx-auto mt-3 max-w-md text-fg-muted">
        It may have been renamed. Browse the full toolbox to find what you need.
      </p>
      <Link
        to={TOOLS_PATH}
        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-medium text-accent-fg transition-colors hover:bg-accent-hover"
      >
        Browse all tools
        <ArrowRight className="h-4 w-4" />
      </Link>
    </section>
  );
}
