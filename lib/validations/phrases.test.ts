import { describe, expect, it } from "vitest";
import { MAX_NOTES_LENGTH } from "@/lib/markdown-notes";
import { phraseSchema } from "./phrases";

describe("phraseSchema notes", () => {
  const validPhrase = {
    text: "break the ice",
    meaning: "To make people feel more comfortable",
  };

  it("accepts notes up to the configured maximum length", () => {
    const result = phraseSchema.safeParse({
      ...validPhrase,
      notes: "a".repeat(MAX_NOTES_LENGTH),
    });

    expect(result.success).toBe(true);
  });

  it("rejects notes longer than the configured maximum length", () => {
    const result = phraseSchema.safeParse({
      ...validPhrase,
      notes: "a".repeat(MAX_NOTES_LENGTH + 1),
    });

    expect(result.success).toBe(false);
  });
});
