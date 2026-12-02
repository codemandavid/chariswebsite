/**
 * One-time: copy the bundled content (src/lib/content/seed.ts) into Sanity.
 *   NEXT_PUBLIC_SANITY_PROJECT_ID=xxx SANITY_WRITE_TOKEN=yyy npm run seed
 * Existing documents with the same IDs are replaced (pass --keep to skip existing).
 */
import { createClient } from "@sanity/client";
import { randomUUID } from "node:crypto";
import { seedHome, seedMinistries, seedSettings } from "../src/lib/content/seed";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.SANITY_STUDIO_PROJECT_ID;
const token = process.env.SANITY_WRITE_TOKEN;
if (!projectId || !token) {
  console.error("Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_WRITE_TOKEN first.");
  process.exit(1);
}
const keep = process.argv.includes("--keep");
const client = createClient({ projectId, dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production", apiVersion: "2025-01-01", token, useCdn: false });

/** Sanity needs a unique _key on every object inside an array. */
function withKeys<T>(v: T): T {
  if (Array.isArray(v)) return v.map((x) => (x && typeof x === "object" && !Array.isArray(x) ? { _key: randomUUID().slice(0, 12), ...withKeys(x) } : withKeys(x))) as T;
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, withKeys(x)])) as T;
  return v;
}

async function main() {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { heroImage, ...settings } = seedSettings;
  const docs: { _id: string; _type: string; [k: string]: unknown }[] = [
    { _id: "siteSettings", _type: "siteSettings", ...withKeys(settings) },
    { _id: "homePage", _type: "homePage", ...withKeys(seedHome) },
    ...seedMinistries.map((m, i) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { image, slug, ...rest } = m;
      return { _id: `ministry-${slug}`, _type: "ministry", slug: { _type: "slug", current: slug }, order: (i + 1) * 10, ...withKeys(rest) };
    }),
  ];
  const tx = client.transaction();
  for (const d of docs) {
    if (keep) tx.createIfNotExists(d);
    else tx.createOrReplace(d);
  }
  await tx.commit();
  console.log(`Seeded ${docs.length} documents into ${projectId}.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
