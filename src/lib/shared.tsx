import type { ReactNode } from "react";
import { Link } from "react-router-dom";

// URLs and counts live in seo.ts (the single source of truth shared with the
// prerender); re-export them here so existing imports keep working.
export { GITHUB_URL, RELEASES_URL, WEB_APP_PATH } from "./seo";
import { TOOL_TOTAL } from "./seo";

/** Display string for the tool count, e.g. "50+". */
export const TOOL_COUNT = `${Math.floor(TOOL_TOTAL / 10) * 10}+`;

export function GithubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49v-1.7c-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9v2.82c0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

export function HexMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 2.5 20.5 7v10L12 21.5 3.5 17V7L12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M12 7.5 16 10v4l-4 2.5L8 14v-4l4-2.5Z" fill="currentColor" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <Link to="/" className="group flex items-center gap-2.5">
      <span className="text-accent transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:rotate-[30deg]">
        <HexMark className="h-7 w-7" />
      </span>
      <span className="font-display text-lg font-semibold tracking-tight">
        Hexkit
      </span>
    </Link>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 font-mono text-xs text-fg-muted">
      {children}
    </span>
  );
}
