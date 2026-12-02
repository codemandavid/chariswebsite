// Kept as `middleware` (Edge runtime) rather than Next 16 `proxy` (Node-only),
// because Edge middleware is the officially supported path on Cloudflare Workers.
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Everything except API routes, Next internals, the admin redirect and files.
  matcher: ["/((?!api|admin|_next|_vercel|.*\\..*).*)"],
};
