// Kept as `middleware` (Edge runtime) rather than Next 16 `proxy` (Node-only),
// because Edge middleware is the officially supported path on Cloudflare Workers.
import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);

/** Main address; the alias domains below are redirected to it. */
const CANONICAL_HOST = "charishaus.org";
const ALIAS_HOSTS = new Set(["www.charishaus.org", "charis-haus.com", "www.charis-haus.com"]);

/** Paths next-intl must not touch: API routes, the admin redirect and files. */
const SKIP_INTL = /^\/(api|admin|_vercel)(\/|$)|\.[^/]+$/;

export default function middleware(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").toLowerCase().split(":")[0];
  if (ALIAS_HOSTS.has(host)) {
    const url = new URL(req.nextUrl.pathname + req.nextUrl.search, `https://${CANONICAL_HOST}`);
    return NextResponse.redirect(url, 301);
  }
  if (SKIP_INTL.test(req.nextUrl.pathname)) return NextResponse.next();
  return intl(req);
}

export const config = {
  // Everything except Next internals (so alias domains redirect for every URL).
  matcher: ["/((?!_next).*)"],
};
