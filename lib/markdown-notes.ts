export const MAX_NOTES_LENGTH = 500;

export type MarkdownFormat =
  | "bold"
  | "italic"
  | "bulleted-list"
  | "numbered-list";

interface MarkdownEdit {
  value: string;
  selectionStart: number;
  selectionEnd: number;
  overflow: boolean;
}

export function applyMarkdownFormat(
  value: string,
  selectionStart: number,
  selectionEnd: number,
  format: MarkdownFormat,
): MarkdownEdit {
  const start = Math.max(0, Math.min(selectionStart, value.length));
  const end = Math.max(start, Math.min(selectionEnd, value.length));

  if (format === "bold" || format === "italic") {
    const marker = format === "bold" ? "**" : "*";
    const placeholder = format === "bold" ? "bold text" : "italic text";
    const selectedText = value.slice(start, end);
    const text = selectedText || placeholder;
    const formattedText = `${marker}${text}${marker}`;
    const nextValue = `${value.slice(0, start)}${formattedText}${value.slice(end)}`;

    if (nextValue.length > MAX_NOTES_LENGTH) {
      return { value, selectionStart: start, selectionEnd: end, overflow: true };
    }

    const formattedStart = start + marker.length;
    return {
      value: nextValue,
      selectionStart: formattedStart,
      selectionEnd: formattedStart + text.length,
      overflow: false,
    };
  }

  const lineStart = value.lastIndexOf("\n", start - 1) + 1;
  const nextLineBreak = value.indexOf("\n", end);
  const lineEnd = nextLineBreak === -1 ? value.length : nextLineBreak;
  const lines = value.slice(lineStart, lineEnd).split("\n");
  let listIndex = 0;
  const formattedLines = lines.map((line) => {
    if (!line.trim()) return line;
    const prefix =
      format === "bulleted-list" ? "- " : `${++listIndex}. `;
    return `${prefix}${line}`;
  });
  const formattedText = formattedLines.join("\n");
  const nextValue =
    value.slice(0, lineStart) + formattedText + value.slice(lineEnd);

  if (nextValue.length > MAX_NOTES_LENGTH) {
    return { value, selectionStart: start, selectionEnd: end, overflow: true };
  }

  return {
    value: nextValue,
    selectionStart: lineStart,
    selectionEnd: lineStart + formattedText.length,
    overflow: false,
  };
}
