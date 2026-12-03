import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { parseCsv } from "@/lib/questions/csv";
import { validateImport, type RefSubject } from "@/lib/questions/import-validation";

/**
 * Checks the starter question bank in content/question-bank against the same
 * validator the import screen uses, so every file imports with no rejected rows.
 */
const dir = path.resolve(import.meta.dirname, "../../content/question-bank/jamb");
const names = [
  ["ENG", "Use of English"],
  ["MTH", "Mathematics"],
  ["PHY", "Physics"],
  ["CHM", "Chemistry"],
  ["BIO", "Biology"],
  ["ECO", "Economics"],
  ["GOV", "Government"],
  ["COM", "Commerce"],
  ["ACC", "Principles of Accounts"],
  ["LIT", "Literature in English"],
  ["CRS", "Christian Religious Studies"],
] as const;
const subjects: RefSubject[] = names.map(([code, name]) => ({ id: code, name, code, examination_id: "jamb", exam_code: "JAMB" }));
const files = readdirSync(dir).filter((f) => f.endsWith(".csv"));

describe("starter JAMB question bank", () => {
  it("has one file per Verity subject", () => {
    expect(files).toHaveLength(names.length);
  });

  for (const file of files) {
    it(`${file} imports cleanly`, () => {
      const text = readFileSync(path.join(dir, file), "utf8");
      const { fields, rows, parseErrors } = parseCsv(text);
      expect(parseErrors).toEqual([]);
      const p = validateImport({ fields, rows, subjects, topics: [], existingQuestionKeys: new Set(), allowedExamCodes: ["JAMB"] });
      expect(p.headerErrors).toEqual([]);
      expect(p.invalid).toEqual([]);
      expect(p.valid.length).toBeGreaterThanOrEqual(100);
      // one subject per file, every row original, explained and free of a year reference
      expect(new Set(p.valid.map((r) => r.subject_id)).size).toBe(1);
      expect(p.valid.every((r) => r.source === "original" && r.explanation && !r.year_reference && r.warnings.length === 0)).toBe(true);
      // answer key spread evenly so position gives nothing away
      const counts = ["A", "B", "C", "D"].map((k) => p.valid.filter((r) => r.correct_option === k).length);
      expect(Math.max(...counts) - Math.min(...counts)).toBeLessThanOrEqual(1);
    });
  }
});
