import { describe, expect, it } from "vitest";
import en from "@/lib/i18n/en.json";
import uz from "@/lib/i18n/uz.json";
import { CURRICULUM_TOPICS } from "@/data/topics";

function flattenKeys(
  obj: Record<string, unknown>,
  prefix = ""
): Array<{ key: string; value: string }> {
  const out: Array<{ key: string; value: string }> = [];
  for (const [k, v] of Object.entries(obj)) {
    const next = prefix ? `${prefix}.${k}` : k;
    if (typeof v === "string") {
      out.push({ key: next, value: v });
    } else if (typeof v === "object" && v !== null) {
      out.push(...flattenKeys(v as Record<string, unknown>, next));
    }
  }
  return out;
}

function extractPlaceholders(text: string): string[] {
  return [...text.matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]).sort();
}

describe("Website localization parity and curriculum integrity", () => {
  it("matches every English and Uzbek dictionary key and interpolation token", () => {
    const enEntries = flattenKeys(en as unknown as Record<string, unknown>);
    const uzEntries = flattenKeys(uz as unknown as Record<string, unknown>);

    expect(enEntries.map((e) => e.key)).toEqual(uzEntries.map((u) => u.key));

    const uzMap = new Map(uzEntries.map((u) => [u.key, u.value]));
    for (const { key, value } of enEntries) {
      const uzVal = uzMap.get(key);
      expect(uzVal, `Missing Uzbek value for ${key}`).toBeDefined();
      expect(uzVal!.trim().length, `Empty Uzbek value for ${key}`).toBeGreaterThan(0);
      expect(extractPlaceholders(uzVal!)).toEqual(extractPlaceholders(value));
    }
  });

  it("sums all 10 curriculum topics accurately to 320 problems", () => {
    expect(CURRICULUM_TOPICS.length).toBe(10);
    const total = CURRICULUM_TOPICS.reduce((sum, t) => sum + t.totalProblems, 0);
    expect(total).toBe(320);
    for (const topic of CURRICULUM_TOPICS) {
      expect(topic.easyCount + topic.mediumCount + topic.hardCount).toBe(
        topic.totalProblems
      );
      expect(topic.en.name.length).toBeGreaterThan(0);
      expect(topic.uz.name.length).toBeGreaterThan(0);
    }
  });
});
