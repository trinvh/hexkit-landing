import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, MonitorDown } from "lucide-react";
import { TOOL_CATEGORIES } from "../data";
import { toolPath, toolsIndexMeta, TOOL_TOTAL, RELEASES_URL } from "../lib/seo";
import { useHead } from "../lib/useHead";

export function Tools() {
  useHead(toolsIndexMeta());

  return (
    <section className="mx-auto max-w-6xl px-5 py-10 lg:py-14">
      <header className="max-w-3xl">
        <p className="font-mono text-sm text-accent">// the toolbox</p>
        <h1 className="mt-2 font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl">
          All {TOOL_TOTAL} tools, one window — and one page each.
        </h1>
        <p className="mt-3 text-fg-muted">
          Every Hexkit tool has its own page with a screenshot, a how-to and
          answers to the common questions. They all run 100% offline. Pick one
          to dive in, or grab the app and use the lot.
        </p>
      </header>

      <div className="mt-12 space-y-12">
        {TOOL_CATEGORIES.map((category) => {
          const Icon = category.icon;
          return (
            <div key={category.name}>
              <div className="flex items-center gap-3 border-b border-border/60 pb-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/12 text-accent">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <h2 className="font-display text-xl font-semibold tracking-tight">
                  {category.name}
                </h2>
                <span className="font-mono text-xs text-fg-subtle">
                  {category.tools.length}
                </span>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {category.tools.map((tool) => (
                  <Link
                    key={tool.slug}
                    to={toolPath(tool.slug)}
                    className="group flex flex-col rounded-card border border-border bg-surface/40 p-4 transition-colors hover:border-border-strong hover:bg-surface"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-semibold tracking-tight">
                        {tool.name}
                      </h3>
                      <ChevronRight className="h-4 w-4 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-fg-muted">
                      {tool.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-16 grain overflow-hidden rounded-[1.5rem] border border-border bg-surface/60 px-6 py-12 text-center sm:px-12">
        <h2 className="mx-auto max-w-2xl font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          Get all {TOOL_TOTAL} in one fast desktop app.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-fg-muted">
          Free for personal use. No account, no uploads — everything runs on
          your machine.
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
            to="/demo"
            className="flex items-center gap-2 rounded-xl border border-border px-5 py-3 font-medium text-fg transition-colors hover:border-border-strong"
          >
            See the demo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
