import { describe, expect, test } from "vitest";
import { answersMatch, normalizeArabic, stripHarakat } from "./arabic";

describe("stripHarakat", () => {
  test("removes short vowels, sukun, shadda and tanween", () => {
    expect(stripHarakat("مَرْحَبًا")).toBe("مرحبا");
    expect(stripHarakat("تَشَرَّفْنَا")).toBe("تشرفنا");
  });

  test("removes tatweel", () => {
    expect(stripHarakat("ـبـ")).toBe("ب");
  });

  test("leaves bare text untouched", () => {
    expect(stripHarakat("باب")).toBe("باب");
  });
});

describe("normalizeArabic", () => {
  test("unifies alef variants", () => {
    expect(normalizeArabic("أنا")).toBe("انا");
    expect(normalizeArabic("إسبانيا")).toBe("اسبانيا");
    expect(normalizeArabic("آمن")).toBe("امن");
  });

  test("treats ta marbuta like ha and alef maqsura like ya", () => {
    expect(normalizeArabic("قهوة")).toBe(normalizeArabic("قهوه"));
    expect(normalizeArabic("على")).toBe(normalizeArabic("علي"));
  });

  test("collapses whitespace and strips punctuation", () => {
    expect(normalizeArabic("  ما   اسمك؟ ")).toBe("ما اسمك");
    expect(normalizeArabic("مرحبا، سمير!")).toBe("مرحبا سمير");
  });
});

describe("answersMatch", () => {
  test("accepts an answer typed without vowel marks", () => {
    expect(answersMatch("شكرا", "شُكْرًا")).toBe(true);
  });

  test("accepts hamza-less alef", () => {
    expect(answersMatch("انا من", "أَنَا مِنْ")).toBe(true);
  });

  test("accepts any listed alternative", () => {
    expect(answersMatch("باب", ["بيت", "بَاب"])).toBe(true);
  });

  test("rejects a different word", () => {
    expect(answersMatch("بيت", "بَاب")).toBe(false);
  });

  test("rejects empty input", () => {
    expect(answersMatch("   ", "بَاب")).toBe(false);
  });
});

describe("normalizeArabic with pasted and hamza variants", () => {
  test("ignores hamza on waw and ya, and standalone hamza", () => {
    expect(normalizeArabic("مسؤول")).toBe("مسوول");
    expect(normalizeArabic("بئر")).toBe("بير");
    expect(normalizeArabic("سماء")).toBe("سما");
  });

  test("strips direction marks and folds presentation forms", () => {
    expect(answersMatch("‏باب‎", "بَاب")).toBe(true);
    expect(normalizeArabic("ﻻ")).toBe("لا");
  });
});
