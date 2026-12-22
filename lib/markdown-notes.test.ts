import { describe, expect, it } from "vitest";
import { applyMarkdownFormat, MAX_NOTES_LENGTH } from "./markdown-notes";

describe("applyMarkdownFormat", () => {
  it("wraps selected text in bold Markdown", () => {
    const result = applyMarkdownFormat("remember this", 0, 8, "bold");

    expect(result.value).toBe("**remember** this");
    expect(result.selectionStart).toBe(2);
    expect(result.selectionEnd).toBe(10);
    expect(result.overflow).toBe(false);
  });

  it("wraps selected text in italic Markdown", () => {
    const result = applyMarkdownFormat("phrase", 2, 6, "italic");

    expect(result.value).toBe("ph*rase*");
    expect(result.selectionStart).toBe(3);
    expect(result.selectionEnd).toBe(7);
  });

  it("inserts a bulleted list for each selected line", () => {
    const result = applyMarkdownFormat(
      "first\nsecond",
      0,
      12,
      "bulleted-list",
    );

    expect(result.value).toBe("- first\n- second");
  });

  it("numbers selected lines in order", () => {
    const result = applyMarkdownFormat(
      "first\nsecond",
      0,
      12,
      "numbered-list",
    );

    expect(result.value).toBe("1. first\n2. second");
  });

  it("does not apply formatting that exceeds the notes limit", () => {
    const value = "a".repeat(MAX_NOTES_LENGTH);
    const result = applyMarkdownFormat(value, 0, value.length, "italic");

    expect(result.value).toBe(value);
    expect(result.overflow).toBe(true);
  });
});
