/**
 * Copy the Hexkit web app (built in the app repo by `make web-bundle` into
 * dist-web/) to dist/app/, where the Worker's static assets serve it at /app/.
 * Tool pages embed it in an iframe. Run after `vite build` + prerender, since
 * those empty dist/.
 *
 * HEXKIT_DIR points at the app repo checkout (default: ../hexkit-devutils).
 */
import { cpSync, existsSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const appDir = resolve(root, process.env.HEXKIT_DIR ?? "../hexkit-devutils");
const source = join(appDir, "dist-web");
const target = join(root, "dist", "app");

if (!existsSync(join(source, "index.html"))) {
  console.error(
    `[copy-app] ${source} not found. Build it with: make -C ${appDir} web-bundle`,
  );
  process.exit(1);
}
if (!existsSync(join(root, "dist", "index.html"))) {
  console.error("[copy-app] dist/ is missing. Run `pnpm run build` first.");
  process.exit(1);
}

rmSync(target, { recursive: true, force: true });
cpSync(source, target, { recursive: true });
console.log(`[copy-app] copied ${source} -> dist/app`);
