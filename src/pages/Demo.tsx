import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  Image as ImageIcon,
  Menu,
  MonitorDown,
  Search,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { TOOL_CATEGORIES, type Tool, type ToolCategory } from "../data";
import { RELEASES_URL, TOOL_COUNT } from "../lib/shared";
import { demoMeta, toolPath } from "../lib/seo";
import { useHead } from "../lib/useHead";

interface Entry {
  id: string;
  tool: Tool;
  category: ToolCategory;
}

interface Group {
  category: ToolCategory;
  entries: Entry[];
}

export function Demo() {
  useHead(demoMeta());
  const allEntries = useMemo<Entry[]>(
    () =>
      TOOL_CATEGORIES.flatMap((category) =>
        category.tools.map((tool) => ({
          id: slug(`${category.name}-${tool.name}`),
          tool,
          category,
        })),
      ),
    [],
  );

  const [query, setQuery] = useState("");
  const filtered = useMemo<Entry[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries;
    return allEntries.filter(
      (e) =>
        e.tool.name.toLowerCase().includes(q) ||
        e.tool.description.toLowerCase().includes(q) ||
        e.category.name.toLowerCase().includes(q),
    );
  }, [allEntries, query]);

  const groups = useMemo<Group[]>(() => {
    const byName = new Map<string, Group>();
    for (const entry of filtered) {
      const key = entry.category.name;
      let g = byName.get(key);
      if (!g) {
        g = { category: entry.category, entries: [] };
        byName.set(key, g);
      }
      g.entries.push(entry);
    }
    return Array.from(byName.values());
  }, [filtered]);

  const [activeId, setActiveId] = useState<string | null>(
    filtered[0]?.id ?? null,
  );
  // When the filter changes, jump focus to whatever is first in the new list.
  useEffect(() => {
    if (filtered.length === 0) {
      setActiveId(null);
      return;
    }
    if (!filtered.some((e) => e.id === activeId)) {
      setActiveId(filtered[0]!.id);
    }
  }, [filtered, activeId]);

  // -- Right pane: scroll-spy ----------------------------------------------
  const sectionRefs = useRef(new Map<string, HTMLElement>());
  const isProgrammaticScroll = useRef(false);

  useEffect(() => {
    if (filtered.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (isProgrammaticScroll.current) return;
        // Pick the entry closest to the viewport's "focus line" (~35% down).
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      {
        // The two large negative margins create a focus band roughly between
        // 25% and 60% of the viewport — whichever section overlaps that band
        // most wins, which feels right while scrolling.
        rootMargin: "-25% 0px -40% 0px",
        threshold: [0, 0.3, 0.6, 1],
      },
    );
    for (const el of sectionRefs.current.values()) observer.observe(el);
    return () => observer.disconnect();
  }, [filtered]);

  // -- Left pane: keep the active sidebar item in view ---------------------
  const sidebarItemRefs = useRef(new Map<string, HTMLAnchorElement>());
  useEffect(() => {
    if (!activeId) return;
    const el = sidebarItemRefs.current.get(activeId);
    if (el) el.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [activeId]);

  // -- Mobile drawer -------------------------------------------------------
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Lock body scroll and close on Escape while the drawer is open.
  useEffect(() => {
    if (!mobileNavOpen) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileNavOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileNavOpen]);

  const handleSelect = useCallback((id: string) => {
    const target = sectionRefs.current.get(id);
    if (!target) return;
    setActiveId(id);
    // Selecting from the mobile drawer should dismiss it so the preview shows.
    setMobileNavOpen(false);
    // Suppress scroll-spy briefly so the programmatic scroll doesn't fight
    // with the observer flipping `activeId` to a closer-but-different entry.
    isProgrammaticScroll.current = true;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 600);
  }, []);

  // The drawer copy keeps its own ref map so its <a> ref callbacks don't
  // clobber the desktop sidebar's entries while both are mounted on mobile.
  const mobileItemRefs = useRef(new Map<string, HTMLAnchorElement>());

  const renderPanel = (
    itemRefs: React.MutableRefObject<Map<string, HTMLAnchorElement>>,
  ) => (
    <SidebarPanel
      query={query}
      onQuery={setQuery}
      groups={groups}
      totalFiltered={filtered.length}
      totalAll={allEntries.length}
      activeId={activeId}
      onSelect={handleSelect}
      itemRefs={itemRefs}
    />
  );

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 lg:py-14">
      <Heading />

      <MobileNavTrigger
        totalFiltered={filtered.length}
        totalAll={allEntries.length}
        onOpen={() => setMobileNavOpen(true)}
      />
      <MobileNavDrawer
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      >
        {renderPanel(mobileItemRefs)}
      </MobileNavDrawer>

      <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
        <aside className="hidden lg:sticky lg:top-20 lg:block lg:max-h-[calc(100dvh-6rem)] lg:self-start lg:overflow-hidden">
          {renderPanel(sidebarItemRefs)}
        </aside>

        <main className="min-w-0">
          {filtered.length === 0 ? (
            <EmptyState query={query} onClear={() => setQuery("")} />
          ) : (
            <div className="space-y-12">
              {groups.map((group) => (
                <div key={group.category.name}>
                  <CategoryHeading category={group.category} />
                  <div className="mt-6 space-y-10">
                    {group.entries.map((entry) => (
                      <SectionCard
                        key={entry.id}
                        entry={entry}
                        registerRef={(el) => {
                          if (el) sectionRefs.current.set(entry.id, el);
                          else sectionRefs.current.delete(entry.id);
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
              <BottomCta />
            </div>
          )}
        </main>
      </div>
    </section>
  );
}

function Heading() {
  return (
    <div className="mb-8 max-w-3xl">
      <p className="font-mono text-sm text-accent">// the toolbox</p>
      <h1 className="mt-2 font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl">
        {TOOL_COUNT} tools in one window.
      </h1>
      <p className="mt-3 text-fg-muted">
        Every tool Hexkit ships, with a short description and a screenshot
        where one's available. Filter the list on the left; the preview on
        the right tracks whatever you focus.
      </p>
    </div>
  );
}

interface SidebarProps {
  query: string;
  onQuery: (q: string) => void;
  groups: Group[];
  totalFiltered: number;
  totalAll: number;
  activeId: string | null;
  onSelect: (id: string) => void;
  itemRefs: React.MutableRefObject<Map<string, HTMLAnchorElement>>;
}

function SidebarPanel({
  query,
  onQuery,
  groups,
  totalFiltered,
  totalAll,
  activeId,
  onSelect,
  itemRefs,
}: SidebarProps) {
  return (
    <div className="flex h-full max-h-full flex-col rounded-card border border-border bg-surface/40">
        <div className="border-b border-border p-3">
          <label className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-fg-subtle" />
            <input
              type="search"
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder="Filter tools…"
              aria-label="Filter tools"
              className="h-9 w-full rounded-lg border border-border bg-canvas pl-9 pr-9 text-sm text-fg placeholder:text-fg-subtle focus:border-border-strong focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => onQuery("")}
                aria-label="Clear filter"
                className="absolute right-2 inline-flex h-6 w-6 items-center justify-center rounded text-fg-subtle hover:bg-surface-2 hover:text-fg"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </label>
          <p className="mt-2 px-1 font-mono text-[11px] text-fg-subtle">
            {totalFiltered === totalAll
              ? `${totalAll} tools`
              : `${totalFiltered} of ${totalAll} tools`}
          </p>
        </div>
        <nav className="flex-1 overflow-y-auto p-2">
          {groups.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-fg-subtle">
              No matches.
            </p>
          ) : (
            groups.map((group) => (
              <div key={group.category.name} className="mb-3">
                <p className="flex items-center gap-1.5 px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
                  <group.category.icon className="h-3 w-3 text-accent" />
                  {group.category.name}
                </p>
                <ul>
                  {group.entries.map((entry) => {
                    const isActive = entry.id === activeId;
                    return (
                      <li key={entry.id}>
                        <a
                          href={`#${entry.id}`}
                          ref={(el) => {
                            if (el) itemRefs.current.set(entry.id, el);
                            else itemRefs.current.delete(entry.id);
                          }}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelect(entry.id);
                          }}
                          className={[
                            "flex items-center gap-2 rounded-md px-2.5 py-1.5 text-sm transition-colors",
                            isActive
                              ? "bg-accent/12 text-fg"
                              : "text-fg-muted hover:bg-surface-2 hover:text-fg",
                          ].join(" ")}
                        >
                          <span
                            aria-hidden
                            className={[
                              "h-1.5 w-1.5 shrink-0 rounded-full",
                              isActive ? "bg-accent" : "bg-fg-subtle/50",
                            ].join(" ")}
                          />
                          <span className="truncate">{entry.tool.name}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}
        </nav>
    </div>
  );
}

interface MobileNavTriggerProps {
  totalFiltered: number;
  totalAll: number;
  onOpen: () => void;
}

function MobileNavTrigger({
  totalFiltered,
  totalAll,
  onOpen,
}: MobileNavTriggerProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="mb-8 flex w-full items-center gap-3 rounded-card border border-border bg-surface/40 px-4 py-3 text-left text-sm text-fg transition-colors hover:border-border-strong lg:hidden"
    >
      <Menu className="h-4.5 w-4.5 shrink-0 text-accent" />
      <span className="font-medium">Browse tools</span>
      <span className="ml-auto font-mono text-[11px] text-fg-subtle">
        {totalFiltered === totalAll
          ? `${totalAll} tools`
          : `${totalFiltered} of ${totalAll}`}
      </span>
    </button>
  );
}

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

function MobileNavDrawer({ open, onClose, children }: MobileNavDrawerProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
      <button
        type="button"
        aria-label="Close tool list"
        onClick={onClose}
        className="absolute inset-0 bg-canvas/70 backdrop-blur-sm"
      />
      <div className="absolute inset-y-0 left-0 flex w-[88%] max-w-sm flex-col bg-canvas shadow-xl">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <p className="font-display text-base font-semibold">Tools</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-fg-subtle hover:bg-surface-2 hover:text-fg"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="min-h-0 flex-1 p-3">{children}</div>
      </div>
    </div>
  );
}

function CategoryHeading({ category }: { category: ToolCategory }) {
  return (
    <div
      id={slug(category.name)}
      className="flex items-center gap-3 border-b border-border/60 pb-4 scroll-mt-24"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/12 text-accent">
        <category.icon className="h-4.5 w-4.5" />
      </span>
      <h2 className="font-display text-xl font-semibold tracking-tight">
        {category.name}
      </h2>
    </div>
  );
}

function SectionCard({
  entry,
  registerRef,
}: {
  entry: Entry;
  registerRef: (el: HTMLElement | null) => void;
}) {
  return (
    <article
      id={entry.id}
      ref={registerRef}
      className="grain scroll-mt-20 overflow-hidden rounded-card border border-border bg-surface/40"
    >
      <ScreenshotTile tool={entry.tool} />
      <div className="space-y-2 px-6 py-5">
        <h3 className="font-display text-xl font-semibold tracking-tight">
          {entry.tool.name}
        </h3>
        <p className="text-sm leading-relaxed text-fg-muted">
          {entry.tool.description}
        </p>
        <Link
          to={toolPath(entry.tool.slug)}
          className="inline-flex items-center gap-1 pt-1 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
        >
          About {entry.tool.name}
          <span aria-hidden>→</span>
        </Link>
      </div>
    </article>
  );
}

function ScreenshotTile({ tool }: { tool: Tool }) {
  if (tool.screenshot) {
    return (
      <div className="aspect-[16/9] overflow-hidden border-b border-border bg-canvas">
        <img
          src={tool.screenshot}
          alt={`${tool.name} interface screenshot`}
          width={1280}
          height={720}
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
      </div>
    );
  }
  return (
    <div
      aria-label="Screenshot coming soon"
      className="flex aspect-[16/9] flex-col items-center justify-center gap-2 border-b border-border bg-surface-2/40 text-fg-subtle"
    >
      <ImageIcon className="h-8 w-8" />
      <p className="font-mono text-xs uppercase tracking-wider">
        Screenshot coming soon
      </p>
    </div>
  );
}

function EmptyState({ query, onClear }: { query: string; onClear: () => void }) {
  return (
    <div className="rounded-card border border-border bg-surface/40 p-10 text-center">
      <p className="font-display text-xl font-semibold">No tools match "{query}".</p>
      <p className="mt-2 text-sm text-fg-muted">
        Try a different keyword, or clear the filter to see everything.
      </p>
      <button
        type="button"
        onClick={onClear}
        className="mt-5 inline-flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-sm text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
      >
        Clear filter
      </button>
    </div>
  );
}

function BottomCta() {
  return (
    <div className="rounded-card border border-border bg-surface/40 px-6 py-10 text-center">
      <h2 className="mx-auto max-w-2xl font-display text-2xl font-semibold tracking-tight sm:text-3xl">
        Try the real thing.
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-fg-muted">
        Grab a build for your platform — every tool above runs in the same
        window on macOS, Windows and Linux.
      </p>
      <Actions />
    </div>
  );
}

function Actions(): ReactNode {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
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
      </Link>
    </div>
  );
}

function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
