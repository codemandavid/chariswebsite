import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Pages are rendered on request and read content from Sanity's CDN,
// so no incremental cache (R2/KV) is needed.
export default defineCloudflareConfig({});
