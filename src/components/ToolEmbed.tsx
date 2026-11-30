import { useEffect, useState } from "react";
import { MonitorDown, ShieldCheck } from "lucide-react";
import { RELEASES_URL, WEB_APP_PATH } from "../lib/seo";

interface ToolEmbedProps {
  /** Hexkit registry id, e.g. "unix-time". */
  appTool: string;
  name: string;
}

/**
 * The live tool from the Hexkit web build (`/app/`), in an iframe.
 *
 * The prerendered HTML holds a fixed-height placeholder, so nothing shifts when
 * the iframe arrives (CLS). The iframe `src` is set after the page's `load`
 * event or 1.5 s after mount, whichever comes first, then an idle callback:
 * late enough not to compete with the page's LCP, but a slow image further
 * down the page can't hold the tool back. The iframe also keeps the app's
 * styles apart from the landing site's.
 */
export function ToolEmbed({ appTool, name }: ToolEmbedProps) {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    // `/app`, not `/app/`: the Worker's drop-trailing-slash would redirect.
    const url = `${WEB_APP_PATH}?embed=${encodeURIComponent(appTool)}&theme=dark`;
    let started = false;
    let cancelled = false;
    const start = () => {
      if (started) return;
      started = true;
      const show = () => {
        if (!cancelled) setSrc(url);
      };
      if (window.requestIdleCallback)
        window.requestIdleCallback(show, { timeout: 1000 });
      else setTimeout(show, 200);
    };
    const fallback = setTimeout(start, 1500);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      cancelled = true;
      clearTimeout(fallback);
      window.removeEventListener("load", start);
    };
  }, [appTool]);

  return (
    <section aria-label={`Use ${name} in your browser`} className="mt-8">
      <div className="h-[600px] overflow-hidden rounded-card border border-border bg-canvas shadow-2xl shadow-black/40 sm:h-[560px]">
        {src ? (
          <iframe
            src={src}
            title={`${name} running in your browser`}
            className="h-full w-full"
          />
        ) : (
          <Placeholder name={name} />
        )}
      </div>
      <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-fg-subtle">
        <span className="flex items-center gap-2">
          <ShieldCheck className="h-3.5 w-3.5 text-accent" />
          Runs locally in your browser via WebAssembly. Nothing you paste is
          uploaded.
        </span>
        <a
          href={RELEASES_URL}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 text-fg-muted transition-colors hover:text-fg"
        >
          <MonitorDown className="h-3.5 w-3.5" />
          Same tool, offline, in the desktop app
        </a>
      </p>
    </section>
  );
}

function Placeholder({ name }: { name: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center text-fg-subtle">
      <p className="font-mono text-xs uppercase tracking-wider">
        Loading {name}…
      </p>
      <noscript>
        <p className="max-w-sm text-sm">
          Turn on JavaScript to use {name} right here, or{" "}
          <a href={RELEASES_URL} className="text-accent underline">
            download Hexkit
          </a>{" "}
          to run it offline.
        </p>
      </noscript>
    </div>
  );
}
