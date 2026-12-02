import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  { ignores: ["node_modules/**", ".next/**", ".open-next/**", ".wrangler/**", "studio/**", "next-env.d.ts", "cloudflare-env.d.ts"] },
];
export default config;
