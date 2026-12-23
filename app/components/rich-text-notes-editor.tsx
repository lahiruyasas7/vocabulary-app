"use client";

import { useEffect, useRef, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import { Markdown } from "@tiptap/markdown";
import StarterKit from "@tiptap/starter-kit";

interface RichTextNotesEditorProps {
  defaultValue?: string | null;
  hasError?: boolean;
  placeholder?: string;
}

const EDITOR_EXTENSIONS = [
  StarterKit.configure({
    link: { openOnClick: false },
  }),
  Markdown,
];

export function RichTextNotesEditor({
  defaultValue,
  hasError = false,
  placeholder,
}: RichTextNotesEditorProps) {
  const [isEmpty, setIsEmpty] = useState(!defaultValue?.trim());
  const notesInputRef = useRef<HTMLInputElement>(null);
  const editor = useEditor(
    {
      extensions: EDITOR_EXTENSIONS,
      content: defaultValue ?? "",
      contentType: "markdown",
      immediatelyRender: false,
      shouldRerenderOnTransaction: false,
      editorProps: {
        attributes: {
          "aria-label": "Notes",
          "aria-invalid": String(hasError),
          class: [
            "min-h-20 px-3 py-2 text-sm text-gray-900 outline-none",
            "[&_h1]:mb-2 [&_h1]:text-2xl [&_h1]:font-bold",
            "[&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold",
            "[&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold",
            "[&_p]:mb-2 [&_p:last-child]:mb-0",
            "[&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5",
            "[&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5",
            "[&_li]:pl-1",
            "[&_strong]:font-bold [&_em]:italic",
          ].join(" "),
        },
      },
      onUpdate: ({ editor: currentEditor }) => {
        if (notesInputRef.current) {
          notesInputRef.current.value = currentEditor.getMarkdown();
        }
        setIsEmpty(currentEditor.isEmpty);
      },
    },
    [defaultValue],
  );

  useEffect(() => {
    const notesInput = notesInputRef.current;
    const form = notesInput?.form;
    if (!editor || !notesInput || !form) return;

    const syncNotesBeforeSubmit = () => {
      notesInput.value = editor.getMarkdown();
    };

    form.addEventListener("submit", syncNotesBeforeSubmit, true);
    return () => {
      form.removeEventListener("submit", syncNotesBeforeSubmit, true);
    };
  }, [editor]);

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
        <ToolbarButton
          label="Bold"
          text="B"
          disabled={!editor}
          onClick={() => editor?.chain().focus().toggleBold().run()}
        />
        <ToolbarButton
          label="Italic"
          text="I"
          italic
          disabled={!editor}
          onClick={() => editor?.chain().focus().toggleItalic().run()}
        />
        <ToolbarButton
          label="Bulleted list"
          text="• List"
          disabled={!editor}
          onClick={() => editor?.chain().focus().toggleBulletList().run()}
        />
        <ToolbarButton
          label="Numbered list"
          text="1. List"
          disabled={!editor}
          onClick={() => editor?.chain().focus().toggleOrderedList().run()}
        />
      </div>
      <div className="relative">
        <EditorContent editor={editor} />
        {isEmpty && placeholder && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-2 text-sm text-gray-300"
          >
            {placeholder}
          </span>
        )}
      </div>
      <input
        ref={notesInputRef}
        type="hidden"
        name="notes"
        defaultValue={defaultValue ?? ""}
      />
    </div>
  );
}

function ToolbarButton({
  label,
  text,
  italic = false,
  disabled,
  onClick,
}: {
  label: string;
  text: string;
  italic?: boolean;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      className={[
        "min-h-8 rounded-md px-2 text-xs text-gray-600 hover:bg-gray-100 hover:text-gray-900",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900",
        label === "Bold" ? "font-bold" : "",
        italic ? "italic" : "",
        label.includes("list") ? "font-medium" : "",
      ].join(" ")}
    >
      {text}
    </button>
  );
}
