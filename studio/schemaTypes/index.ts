import { defineArrayMember, defineField, defineType } from "sanity";

export const SINGLETONS = ["siteSettings", "homePage"];

/* ───────── Bilingual field helpers ───────── */

const localeString = defineType({
  name: "localeString",
  title: "Text (EN / DE)",
  type: "object",
  fields: [
    defineField({ name: "en", title: "English", type: "string", validation: (r) => r.required() }),
    defineField({ name: "de", title: "Deutsch", type: "string", validation: (r) => r.required() }),
  ],
  options: { columns: 2 },
});

const localeText = defineType({
  name: "localeText",
  title: "Long text (EN / DE)",
  type: "object",
  fields: [
    defineField({ name: "en", title: "English", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({ name: "de", title: "Deutsch", type: "text", rows: 4, validation: (r) => r.required() }),
  ],
});

const titledText = defineType({
  name: "titledText",
  title: "Title + text",
  type: "object",
  fields: [
    defineField({ name: "title", type: "localeString" }),
    defineField({ name: "body", type: "localeText" }),
  ],
  preview: { select: { title: "title.en", subtitle: "body.en" } },
});

const titleAndShortText = defineType({
  name: "titleAndShortText",
  title: "Item",
  type: "object",
  fields: [
    defineField({ name: "title", type: "localeString" }),
    defineField({ name: "text", type: "localeText" }),
  ],
  preview: { select: { title: "title.en", subtitle: "text.en" } },
});

/* ───────── Recurring gathering (the monthly rhythm) ───────── */

const gathering = defineType({
  name: "gathering",
  title: "Recurring gathering",
  type: "object",
  fields: [
    defineField({ name: "key", title: "Key (do not change)", type: "string", description: "Links the gathering to its ministry, e.g. charis-experience", validation: (r) => r.required() }),
    defineField({ name: "name", type: "localeString" }),
    defineField({ name: "short", title: "Short description", type: "localeString" }),
    defineField({
      name: "weekday",
      type: "number",
      options: {
        list: [
          { title: "Sunday", value: 0 },
          { title: "Monday", value: 1 },
          { title: "Tuesday", value: 2 },
          { title: "Wednesday", value: 3 },
          { title: "Thursday", value: 4 },
          { title: "Friday", value: 5 },
          { title: "Saturday", value: 6 },
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "weeksOfMonth",
      title: "Which weeks of the month?",
      description: "Leave empty for every week. E.g. tick 1 for “first Saturday of the month”.",
      type: "array",
      of: [{ type: "number" }],
      options: { list: [1, 2, 3, 4, 5].map((n) => ({ title: `${n}.`, value: n })), layout: "grid" },
    }),
    defineField({ name: "time", title: "Start time (HH:mm, Berlin)", type: "string", validation: (r) => r.required().regex(/^\d{2}:\d{2}$/) }),
    defineField({ name: "durationMinutes", title: "Duration (minutes)", type: "number", initialValue: 120 }),
    defineField({ name: "isMain", title: "Main gathering", type: "boolean" }),
  ],
  preview: { select: { title: "name.en", time: "time", wd: "weekday" }, prepare: ({ title, time, wd }) => ({ title, subtitle: `${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][wd] ?? ""} ${time ?? ""}` }) },
});

/* ───────── Documents ───────── */

const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  groups: [
    { name: "contact", title: "Address & contact", default: true },
    { name: "rhythm", title: "Meeting times" },
    { name: "brand", title: "Brand & SEO" },
  ],
  fields: [
    defineField({ name: "name", type: "string", group: "brand", initialValue: "Charis Haus Berlin" }),
    defineField({ name: "motto", type: "localeString", group: "brand" }),
    defineField({ name: "tagline", type: "localeString", group: "brand" }),
    defineField({ name: "heroImage", title: "Home hero photo (optional)", type: "image", group: "brand", options: { hotspot: true } }),
    defineField({
      name: "address",
      type: "object",
      group: "contact",
      fields: [
        defineField({ name: "street", type: "string" }),
        defineField({ name: "floor", type: "localeString" }),
        defineField({ name: "venue", type: "string" }),
        defineField({ name: "postalCode", type: "string" }),
        defineField({ name: "city", type: "string" }),
        defineField({ name: "district", type: "string" }),
      ],
    }),
    defineField({
      name: "geo",
      title: "Map position",
      type: "object",
      group: "contact",
      options: { columns: 2 },
      fields: [defineField({ name: "lat", type: "number" }), defineField({ name: "lng", type: "number" })],
    }),
    defineField({ name: "email", type: "string", group: "contact", validation: (r) => r.email() }),
    defineField({ name: "instagram", title: "Instagram handle (without @)", type: "string", group: "contact" }),
    defineField({ name: "languagesNote", type: "localeString", group: "rhythm" }),
    defineField({ name: "openToAllNote", type: "localeString", group: "rhythm" }),
    defineField({ name: "noGatheringNote", type: "localeString", group: "rhythm" }),
    defineField({ name: "rhythm", title: "Recurring gatherings", type: "array", group: "rhythm", of: [defineArrayMember({ type: "gathering" })] }),
    defineField({
      name: "seo",
      title: "Search engines (Google)",
      type: "object",
      group: "brand",
      fields: [
        defineField({ name: "title", title: "Page title", type: "localeString" }),
        defineField({ name: "description", title: "Description", type: "localeText", validation: (r) => r.custom((v: { en?: string; de?: string } | undefined) => (v && ((v.en?.length ?? 0) > 170 || (v.de?.length ?? 0) > 170) ? "Keep under ~160 characters for Google" : true)).warning() }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});

const homePage = defineType({
  name: "homePage",
  title: "Home page",
  type: "document",
  fields: [
    defineField({ name: "whoWeAre", type: "titledText" }),
    defineField({ name: "story", type: "titledText" }),
    defineField({
      name: "beliefs",
      type: "object",
      fields: [
        defineField({ name: "title", type: "localeString" }),
        defineField({ name: "intro", type: "localeText" }),
        defineField({ name: "items", type: "array", of: [defineArrayMember({ type: "titleAndShortText" })] }),
      ],
    }),
    defineField({
      name: "anchors",
      title: "Four anchors",
      type: "object",
      fields: [
        defineField({ name: "title", type: "localeString" }),
        defineField({ name: "items", type: "array", of: [defineArrayMember({ type: "titleAndShortText" })], validation: (r) => r.max(4) }),
      ],
    }),
    defineField({
      name: "audience",
      title: "Who we're for",
      type: "object",
      fields: [
        defineField({ name: "title", type: "localeString" }),
        defineField({ name: "body", type: "localeText" }),
        defineField({ name: "groups", type: "array", of: [defineArrayMember({ type: "titleAndShortText" })], validation: (r) => r.max(3) }),
      ],
    }),
    defineField({
      name: "vision",
      title: "Vision: one year with us",
      type: "object",
      fields: [
        defineField({ name: "title", type: "localeString" }),
        defineField({ name: "intro", type: "localeString" }),
        defineField({ name: "items", type: "array", of: [defineArrayMember({ type: "titleAndShortText" })] }),
      ],
    }),
    defineField({ name: "questions", title: "Ask your questions", type: "titledText" }),
    defineField({ name: "power", title: "Experience His power and love", type: "titledText" }),
    defineField({ name: "firstVisit", title: "Your first visit", type: "titledText" }),
    defineField({
      name: "faqs",
      title: "FAQs",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "faq",
          fields: [defineField({ name: "q", title: "Question", type: "localeString" }), defineField({ name: "a", title: "Answer", type: "localeText" })],
          preview: { select: { title: "q.en", subtitle: "a.en" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Home page" }) },
});

const ministry = defineType({
  name: "ministry",
  title: "Ministry",
  type: "document",
  fields: [
    defineField({ name: "name", type: "localeString" }),
    defineField({ name: "slug", type: "slug", options: { source: "name.en" }, validation: (r) => r.required() }),
    defineField({ name: "gatheringKey", title: "Linked gathering key", type: "string", description: "Must match a key under Site settings → Meeting times" }),
    defineField({ name: "summary", type: "localeString" }),
    defineField({ name: "body", type: "localeText" }),
    defineField({
      name: "anchors",
      title: "Anchors (1–4)",
      type: "array",
      of: [{ type: "number" }],
      options: { list: [1, 2, 3, 4].map((n) => ({ title: String(n), value: n })), layout: "grid" },
    }),
    defineField({ name: "image", title: "Photo (optional)", type: "image", options: { hotspot: true } }),
    defineField({ name: "order", type: "number", initialValue: 10 }),
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name.en", subtitle: "summary.en", media: "image" } },
});

const event = defineType({
  name: "event",
  title: "Event",
  type: "document",
  fields: [
    defineField({ name: "title", type: "localeString", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Web address", type: "slug", options: { source: "title.en", maxLength: 80 }, validation: (r) => r.required() }),
    defineField({ name: "start", title: "Starts", type: "datetime", options: { timeStep: 15 }, validation: (r) => r.required() }),
    defineField({ name: "end", title: "Ends (optional)", type: "datetime", options: { timeStep: 15 } }),
    defineField({ name: "location", title: "Location (leave empty for our usual venue)", type: "string" }),
    defineField({ name: "description", type: "localeText" }),
    defineField({ name: "image", title: "Flyer / photo", type: "image", options: { hotspot: true } }),
    defineField({ name: "featured", title: "Feature at top of Events page", type: "boolean", initialValue: true }),
  ],
  orderings: [{ title: "Date", name: "start", by: [{ field: "start", direction: "asc" }] }],
  preview: {
    select: { title: "title.en", start: "start", media: "image" },
    prepare: ({ title, start, media }) => ({
      title,
      media,
      subtitle: start ? new Date(start).toLocaleString("de-DE", { timeZone: "Europe/Berlin", dateStyle: "medium", timeStyle: "short" }) : "No date",
    }),
  },
});

export const schemaTypes = [localeString, localeText, titledText, titleAndShortText, gathering, siteSettings, homePage, ministry, event];
