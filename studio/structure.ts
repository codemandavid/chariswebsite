import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Charis Haus")
    .items([
      S.documentTypeListItem("event").title("Events").icon(() => "📅"),
      S.divider(),
      S.listItem().title("Site settings").icon(() => "⚙️").id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings").title("Site settings")),
      S.listItem().title("Home page").icon(() => "🏠").id("homePage")
        .child(S.document().schemaType("homePage").documentId("homePage").title("Home page")),
      S.documentTypeListItem("ministry").title("Ministries").icon(() => "🔥"),
    ]);
