import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || "arrn2s1a",
    dataset: process.env.SANITY_STUDIO_DATASET || "production",
  },
  // Hosted at https://charishaus.sanity.studio
  studioHost: "charishaus",
  deployment: { appId: "hzlrzzd0kgcj8imhrdtu9kg1", autoUpdates: true },
});
