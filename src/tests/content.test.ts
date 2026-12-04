import { describe, expect, it } from "vitest";
import { site } from "../content/site";

describe("news content", () => {
  it("provides at least five entries", () => {
    expect(site.news.length).toBeGreaterThanOrEqual(5);
  });

  it("is sortable into the latest five in descending date order", () => {
    const latest = [...site.news]
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 5);
    expect(latest).toHaveLength(5);
    for (let i = 1; i < latest.length; i++) {
      expect(latest[i - 1].date >= latest[i].date).toBe(true);
    }
    expect(latest[0].date).toBe("2026-11");
  });
});

describe("places content", () => {
  it("has ten cities with coordinates and photos", () => {
    expect(site.places).toHaveLength(10);
    for (const place of site.places) {
      expect(typeof place.latitude).toBe("number");
      expect(typeof place.longitude).toBe("number");
      expect(place.photos.length).toBeGreaterThan(0);
    }
  });
});
