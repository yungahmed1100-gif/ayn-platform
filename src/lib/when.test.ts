import { describe, expect, test } from "vitest";
import { DAY_MS } from "./srs";
import { describeWhen, nextReviewLabel } from "./when";

const NOW = Date.UTC(2026, 0, 1);

describe("describeWhen", () => {
  test("says now for anything already due", () => {
    expect(describeWhen(NOW - DAY_MS, NOW)).toEqual({ ar: "الآن", en: "now" });
  });

  test("uses tomorrow and the Arabic dual for one and two days", () => {
    expect(describeWhen(NOW + DAY_MS, NOW).en).toBe("tomorrow");
    expect(describeWhen(NOW + 2 * DAY_MS, NOW).ar).toBe("بعد يومين");
  });

  test("agrees the Arabic noun with the number", () => {
    expect(describeWhen(NOW + 7 * DAY_MS, NOW)).toEqual({ ar: "بعد 7 أيام", en: "in 7 days" });
    expect(describeWhen(NOW + 14 * DAY_MS, NOW).ar).toBe("بعد 14 يومًا");
  });
});

describe("nextReviewLabel", () => {
  test("falls back when nothing is scheduled", () => {
    expect(nextReviewLabel(null, NOW, { ar: "قريبًا", en: "soon" }).en).toBe("Next review: soon.");
  });

  test("names the day when something is scheduled", () => {
    expect(nextReviewLabel(NOW + DAY_MS, NOW, { ar: "", en: "" })).toEqual({
      ar: "المراجعة التالية: غدًا",
      en: "Next review: tomorrow.",
    });
  });
});
