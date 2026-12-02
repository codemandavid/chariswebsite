import { describe, expect, it } from "vitest";
import { seedSettings } from "../src/lib/content/seed";
import { berlinISO, occursOn, rhythmOccurrences, upcoming } from "../src/lib/schedule";

const byKey = (k: string) => seedSettings.rhythm.find((g) => g.key === k)!;

describe("rhythm", () => {
  it("places Saturday gatherings on the 1st/2nd/3rd Saturdays only (Dec 2026)", () => {
    // Saturdays in Dec 2026: 5, 12, 19, 26
    expect(occursOn(byKey("school-of-prayer"), 2026, 12, 5)).toBe(true);
    expect(occursOn(byKey("outreaches"), 2026, 12, 12)).toBe(true);
    expect(occursOn(byKey("school-of-leadership"), 2026, 12, 19)).toBe(true);
    for (const g of seedSettings.rhythm) expect(occursOn(g, 2026, 12, 26)).toBe(false);
  });

  it("skips 5th Saturdays (Aug 2026 has 5)", () => {
    // Saturdays Aug 2026: 1, 8, 15, 22, 29
    const sat = seedSettings.rhythm.filter((g) => g.weekday === 6);
    expect(sat.some((g) => occursOn(g, 2026, 8, 22))).toBe(false);
    expect(sat.some((g) => occursOn(g, 2026, 8, 29))).toBe(false);
    expect(occursOn(byKey("school-of-prayer"), 2026, 8, 1)).toBe(true);
  });

  it("has Charis Experience every Sunday", () => {
    for (const d of [6, 13, 20, 27]) expect(occursOn(byKey("charis-experience"), 2026, 12, d)).toBe(true);
    expect(occursOn(byKey("charis-experience"), 2026, 12, 7)).toBe(false);
  });

  it("uses the correct Berlin offset across DST", () => {
    expect(berlinISO(2026, 12, 6, "13:00")).toBe("2026-12-06T13:00:00+01:00");
    expect(berlinISO(2026, 7, 5, "13:00")).toBe("2026-07-05T13:00:00+02:00");
  });

  it("generates a month of upcoming items in order", () => {
    const from = new Date("2026-12-02T10:00:00Z");
    const occ = rhythmOccurrences(seedSettings, { from, days: 31 });
    expect(occ.map((o) => o.id).slice(0, 4)).toEqual([
      "school-of-prayer-2026-12-05",
      "charis-experience-2026-12-06",
      "outreaches-2026-12-12",
      "charis-experience-2026-12-13",
    ]);
  });

  it("merges special events and hides past ones", () => {
    const from = new Date("2026-12-02T10:00:00Z");
    const list = upcoming(
      seedSettings,
      [
        { slug: "past", title: { en: "Past", de: "Vorbei" }, start: "2026-11-01T18:00:00+01:00", description: { en: "", de: "" } },
        { slug: "xmas", title: { en: "Christmas", de: "Weihnachten" }, start: "2026-12-04T18:00:00+01:00", description: { en: "", de: "" } },
      ],
      { from, days: 14 },
    );
    expect(list[0].id).toBe("event-xmas");
    expect(list.find((o) => o.slug === "past")).toBeUndefined();
  });
});
