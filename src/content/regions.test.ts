import { describe, expect, it } from "vitest";
import { REGIONS, RegionSchema } from "./regions";
import { ZONE_GEOMETRY } from "./map/arabWorld";
import { PHOTO_CREDITS } from "./map/photoCredits";

describe("story-map regions", () => {
  it("every region passes the schema", () => {
    for (const r of REGIONS) expect(() => RegionSchema.parse(r)).not.toThrow();
  });

  it("starts with Oman, the featured zone", () => {
    expect(REGIONS[0].id).toBe("oman");
  });

  it("has geometry and a credited photo for every region", () => {
    const ids = new Set(ZONE_GEOMETRY.map((z) => z.id));
    for (const r of REGIONS) {
      expect(ids.has(r.id)).toBe(true);
      expect(PHOTO_CREDITS[r.id]?.license).toMatch(/^(CC0|Public domain|CC BY)/);
    }
    expect(REGIONS).toHaveLength(ZONE_GEOMETRY.length);
  });

  it("ships every greeting flagged for native review", () => {
    for (const r of REGIONS) expect(r.reviewStatus).toBe("needs-native-review");
  });
});
