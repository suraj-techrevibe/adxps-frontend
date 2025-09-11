"use client";

import "./styles/index.css";

import { EditorContent, type Content } from "@tiptap/react";

import { cn } from "@/lib/utils";
import {
  type useRichTextEditorProps,
  useRichTextEditor,
} from "@/hooks/use-rich-text-editor";

export interface RichTextEditorProps
  extends Omit<useRichTextEditorProps, "onUpdate"> {
  content?: Content;
  className?: string;
}

export const RichTextRenderer = ({
  content,
  className,
}: RichTextEditorProps) => {
  const editor = useRichTextEditor({
    value: content,
  });

  if (!editor) {
    return null;
  }

  return (
    <EditorContent
      editor={editor}
      className={cn("minimal-tiptap-editor", className)}
      readOnly={true}
    />
  );
};
