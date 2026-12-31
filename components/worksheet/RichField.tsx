"use client";

/**
 * A rich-text worksheet field edited with Tiptap (MIT).
 * The stored value stays plain text, so saving, checks and the Markdown
 * export keep working exactly as with the plain textareas.
 */
import { useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import styles from "./Worksheet.module.css";

type Props = {
  id: string;
  value: string;
  readOnly: boolean;
  describedBy: string;
  labelledBy: string;
  labels: { bold: string; list: string };
  onChange: (value: string) => void;
};

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const toHtml = (text: string) =>
  text
    .split(/\n{2,}/)
    .map((paragraph) => `<p>${escapeHtml(paragraph).replace(/\n/g, "<br>")}</p>`)
    .join("");

export function RichField({ id, value, readOnly, describedBy, labelledBy, labels, onChange }: Props) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: toHtml(value),
    editable: !readOnly,
    immediatelyRender: false,
    editorProps: {
      attributes: { id, role: "textbox", "aria-multiline": "true", "aria-labelledby": labelledBy, "aria-describedby": describedBy, class: styles.richEditor },
    },
    onUpdate: ({ editor: current, transaction }) => {
      if (readOnly || !transaction.docChanged) return;
      const next = current.getText({ blockSeparator: "\n" });
      if (next === value) return;
      onChange(next);
    },
  });

  // Example switches and record changes arrive from outside the editor.
  useEffect(() => {
    if (!editor || editor.isFocused) return;
    if (editor.getText({ blockSeparator: "\n" }) !== value) {
      editor.commands.setContent(toHtml(value), { emitUpdate: false });
    }
  }, [editor, value]);

  useEffect(() => {
    editor?.setEditable(!readOnly, false);
  }, [editor, readOnly]);

  if (!editor) return null;
  return (
    <div>
      <div className={styles.richTools}>
        <button
          type="button"
          className={styles.richTool}
          disabled={readOnly}
          aria-pressed={editor.isActive("bold")}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          {labels.bold}
        </button>
        <button
          type="button"
          className={styles.richTool}
          disabled={readOnly}
          aria-pressed={editor.isActive("bulletList")}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          {labels.list}
        </button>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
