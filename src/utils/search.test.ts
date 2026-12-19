import { describe, expect, it } from "vitest";
import { matches, normalize } from "./search";

describe("search", () => {
  it("ignores case, accents and apostrophes", () => {
    expect(normalize("  N'Doul  ")).toBe("ndoul");
    expect(matches("polnareff", "Jean Pierre Polnareff")).toBe(true);
    expect(matches("ndoul", "N'Doul")).toBe(true);
    expect(matches("cafe", "Café")).toBe(true);
  });

  it("requires every word, across any field", () => {
    expect(matches("star jotaro", "Star Platinum", "Jotaro Kujo")).toBe(true);
    expect(matches("star dio", "Star Platinum", "Jotaro Kujo")).toBe(false);
  });

  it("matches Chinese substrings and the original name side by side", () => {
    expect(matches("承太郎", "空条承太郎", "Jotaro Kujo")).toBe(true);
    expect(matches("jotaro", "空条承太郎", "Jotaro Kujo")).toBe(true);
  });

  it("matches everything for an empty query", () => {
    expect(matches("   ", "anything")).toBe(true);
  });
});
