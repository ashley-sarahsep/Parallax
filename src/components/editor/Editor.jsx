/**
 * Editor — a thin TipTap wrapper used for both the reading view (read-only) and
 * edit mode. The generated narrative is the star, so the editor content carries
 * the serif reading styling (.prose-reading) rather than app chrome.
 *
 * The parent remounts this via `key` when the version or the read/edit mode
 * changes, so content is set once per mount and we don't fight ProseMirror's
 * internal state. onChange fires only while editable.
 */
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

export default function Editor({ content, editable = false, onChange }) {
  const editor = useEditor({
    extensions: [StarterKit],
    content,
    editable,
    immediatelyRender: false, // avoid hydration/StrictMode double-render warnings
    editorProps: {
      attributes: {
        class: 'prose-reading max-w-none focus:outline-none',
      },
    },
    onUpdate: ({ editor: ed }) => onChange?.(ed.getHTML()),
  });

  if (!editor) return null;
  return <EditorContent editor={editor} />;
}
