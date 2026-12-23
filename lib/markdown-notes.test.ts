import { Editor } from "@tiptap/core";
import { Markdown } from "@tiptap/markdown";
import StarterKit from "@tiptap/starter-kit";
import { describe, expect, it } from "vitest";

describe("rich-text notes Markdown storage", () => {
  it("round-trips headings, emphasis, and both list styles", () => {
    const markdown = [
      "# Simple explanation",
      "",
      "**Bold** and *italic* text.",
      "",
      "- First point",
      "- Second point",
      "",
      "1. First step",
      "2. Second step",
    ].join("\n");
    const editor = new Editor({
      extensions: [StarterKit, Markdown],
      content: markdown,
      contentType: "markdown",
    });

    try {
      expect(editor.getMarkdown()).toBe(markdown);
      expect(JSON.stringify(editor.getJSON())).toContain('"type":"bold"');
      expect(JSON.stringify(editor.getJSON())).toContain('"type":"italic"');
      expect(JSON.stringify(editor.getJSON())).toContain('"type":"bulletList"');
      expect(JSON.stringify(editor.getJSON())).toContain('"type":"orderedList"');
    } finally {
      editor.destroy();
    }
  });
});
