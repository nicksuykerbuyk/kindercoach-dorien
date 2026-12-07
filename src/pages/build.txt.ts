/** /build.txt: commit van deze build (Cloudflare Workers Builds). De automatische klikronde wacht hierop. */
export const prerender = true;
export const GET = () =>
  new Response(`${(globalThis as any).process?.env?.WORKERS_CI_COMMIT_SHA ?? 'lokaal'}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
