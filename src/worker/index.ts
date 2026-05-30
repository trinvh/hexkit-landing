/**
 * Cloudflare Worker entry point.
 *
 * Serves the statically-built landing page from the `ASSETS` binding and
 * reserves `/api/*` for future license checkout / validation endpoints.
 */

interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}

const jsonHeaders = { "content-type": "application/json; charset=utf-8" };

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      return new Response(
        JSON.stringify({
          ok: false,
          message: "License API is not available yet.",
        }),
        { status: 501, headers: jsonHeaders },
      );
    }

    return env.ASSETS.fetch(request);
  },
};
