import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Globe, MonitorDown } from "lucide-react";
import {
  GITHUB_URL,
  GithubMark,
  RELEASES_URL,
  WEB_APP_PATH,
  Wordmark,
} from "../lib/shared";

const NAV_LINKS: { label: string; to: string }[] = [
  { label: "Features", to: "/#features" },
  { label: "Tools", to: "/tools" },
  { label: "Demo", to: "/demo" },
];

export function Layout() {
  const location = useLocation();

  // Route changes: hash → scroll to anchor; no hash → jump to top so a new
  // page renders from its start instead of inheriting the previous scroll.
  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        // rAF so the target's layout is settled before scrolling.
        requestAnimationFrame(() =>
          el.scrollIntoView({ behavior: "auto", block: "start" }),
        );
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash, location.key]);

  return (
    <div className="min-h-dvh">
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-canvas/70 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Wordmark />
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) =>
            link.to.startsWith("/#") ? (
              // Hash links jump to a section on the home page from anywhere.
              <Link
                key={link.to}
                to={link.to}
                className="text-sm text-fg-muted transition-colors hover:text-fg"
              >
                {link.label}
              </Link>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm transition-colors ${
                    isActive ? "text-fg" : "text-fg-muted hover:text-fg"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ),
          )}
        </div>
        <div className="flex items-center gap-2">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-fg-muted transition-colors hover:border-border-strong hover:text-fg sm:flex"
          >
            <GithubMark className="h-4 w-4" />
            GitHub
          </a>
          {/* A plain link, not <Link>: /app is a separate app, not a route here. */}
          <a
            href={WEB_APP_PATH}
            className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-fg transition-colors hover:border-border-strong"
          >
            <Globe className="h-4 w-4 text-accent" />
            <span className="sm:hidden">Online</span>
            <span className="hidden sm:inline">Free online version</span>
          </a>
          <a
            href={RELEASES_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg bg-accent px-3.5 py-2 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
          >
            <MonitorDown className="h-4 w-4" />
            Download
          </a>
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row">
        <Wordmark />
        <div className="flex items-center gap-6 text-sm text-fg-muted">
          <Link to="/#features" className="transition-colors hover:text-fg">
            Features
          </Link>
          <Link to="/tools" className="transition-colors hover:text-fg">
            Tools
          </Link>
          <Link to="/demo" className="transition-colors hover:text-fg">
            Demo
          </Link>
          <Link to="/#pricing" className="transition-colors hover:text-fg">
            Pricing
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-fg"
          >
            GitHub
          </a>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-10">
        <p className="font-mono text-xs text-fg-subtle">
          © 2026 Tri Nguyen · Source-available under the PolyForm Noncommercial
          License 1.0.0 · Free for personal use.
        </p>
      </div>
    </footer>
  );
}
