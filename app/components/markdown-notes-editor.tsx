"use client";

import { useRef, useState } from "react";
import {
  applyMarkdownFormat,
  MAX_NOTES_LENGTH,
  type MarkdownFormat,
} from "@/lib/markdown-notes";

interface MarkdownNotesEditorProps {
  defaultValue?: string | null;
  hasError?: boolean;
  placeholder?: string;
}

const FORMAT_BUTTONS: {
  format: MarkdownFormat;
  label: string;
  text: string;
}[] = [
  { format: "bold", label: "Bold", text: "B" },
  { format: "italic", label: "Italic", text: "I" },
  { format: "bulleted-list", label: "Bulleted list", text: "• List" },
  { format: "numbered-list", label: "Numbered list", text: "1. List" },
];

export function MarkdownNotesEditor({
  defaultValue,
  hasError = false,
  placeholder,
}: MarkdownNotesEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [formattingError, setFormattingError] = useState("");

  function formatSelection(format: MarkdownFormat) {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const edit = applyMarkdownFormat(
      textarea.value,
      textarea.selectionStart,
      textarea.selectionEnd,
      format,
    );

    if (edit.overflow) {
      setFormattingError(
        `Formatting would exceed the ${MAX_NOTES_LENGTH}-character limit.`,
      );
      return;
    }

    textarea.value = edit.value;
    textarea.setSelectionRange(edit.selectionStart, edit.selectionEnd);
    textarea.focus();
    setFormattingError("");
  }

  return (
    <div
      className={[
        "overflow-hidden rounded-lg border bg-white transition-colors",
        "focus-within:border-transparent focus-within:outline-none focus-within:ring-2 focus-within:ring-gray-900",
        hasError ? "border-red-300" : "border-gray-200",
      ].join(" ")}
    >
      <div
        aria-label="Notes formatting"
        className="flex flex-wrap items-center gap-1 border-b border-gray-100 p-1.5"
        role="group"
      >
        {FORMAT_BUTTONS.map(({ format, label, text }) => (
          <button
            key={format}
            type="button"
            aria-label={label}
            title={label}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => formatSelection(format)}
            className={[
              "min-h-8 rounded-md px-2 text-xs text-gray-600 hover:bg-gray-100 hover:text-gray-900",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900",
              format === "bold" ? "font-bold" : "",
              format === "italic" ? "italic" : "",
              format.endsWith("list") ? "font-medium" : "",
            ].join(" ")}
          >
            {text}
          </button>
        ))}
      </div>
      <textarea
        ref={textareaRef}
        name="notes"
        aria-label="Notes"
        aria-invalid={hasError}
        maxLength={MAX_NOTES_LENGTH}
        rows={3}
        defaultValue={defaultValue ?? ""}
        placeholder={placeholder}
        onChange={() => setFormattingError("")}
        className="block w-full resize-y px-3 py-2 text-sm text-gray-900 placeholder:text-gray-300 focus:outline-none"
      />
      {formattingError && (
        <p role="status" className="px-3 pb-2 text-xs text-red-600">
          {formattingError}
        </p>
      )}
    </div>
  );
}
