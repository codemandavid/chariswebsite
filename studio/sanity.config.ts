import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes, SINGLETONS } from "./schemaTypes";
import { structure } from "./structure";
import { analyticsTool } from "./tools/analytics";
import { messagesTool } from "./tools/messages";

export default defineConfig({
  name: "charis-haus",
  title: "Charis Haus Admin",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || "REPLACE_ME",
  dataset: process.env.SANITY_STUDIO_DATASET || "production",
  // Token login so the Analytics/Messages tabs can authenticate against the website API
  auth: { loginMethod: "token" },
  plugins: [structureTool({ structure }), analyticsTool(), messagesTool()],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({ schemaType }) => !SINGLETONS.includes(schemaType)),
  },
  document: {
    actions: (input, context) =>
      SINGLETONS.includes(context.schemaType)
        ? input.filter(({ action }) => action && ["publish", "discardChanges", "restore"].includes(action))
        : input,
  },
});
