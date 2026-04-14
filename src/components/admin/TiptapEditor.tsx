"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import { 
  Bold, 
  Italic, 
  List, 
  ListOrdered, 
  Type, 
  Link as LinkIcon, 
  Undo, 
  Redo, 
  Underline as UnderlineIcon,
  Heading1,
  Heading2,
  Heading3
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TiptapEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
}

const MenuBar = ({ editor }: { editor: any }) => {
  if (!editor) return null;

  return (
    <div className="flex flex-wrap gap-1 p-2 bg-zinc-50 border-b border-zinc-200">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => editor.chain().focus().toggleBold().run()}
        disabled={!editor.can().chain().focus().toggleBold().run()}
        className={cn("h-8 w-8 p-0 rounded-lg", editor.isActive("bold") ? "bg-zinc-200 text-zinc-900" : "text-zinc-500")}
      >
        <Bold size={14} />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => editor.chain().focus().toggleItalic().run()}
        disabled={!editor.can().chain().focus().toggleItalic().run()}
        className={cn("h-8 w-8 p-0 rounded-lg", editor.isActive("italic") ? "bg-zinc-200 text-zinc-900" : "text-zinc-500")}
      >
        <Italic size={14} />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        className={cn("h-8 w-8 p-0 rounded-lg", editor.isActive("underline") ? "bg-zinc-200 text-zinc-900" : "text-zinc-500")}
      >
        <UnderlineIcon size={14} />
      </Button>

      <div className="w-px h-4 bg-zinc-200 mx-1 self-center" />

      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        className={cn("h-8 w-8 p-0 rounded-lg", editor.isActive("heading", { level: 1 }) ? "bg-zinc-200 text-zinc-900" : "text-zinc-500")}
      >
        <Heading1 size={14} />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={cn("h-8 w-8 p-0 rounded-lg", editor.isActive("heading", { level: 2 }) ? "bg-zinc-200 text-zinc-900" : "text-zinc-500")}
      >
        <Heading2 size={14} />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        className={cn("h-8 w-8 p-0 rounded-lg", editor.isActive("heading", { level: 3 }) ? "bg-zinc-200 text-zinc-900" : "text-zinc-500")}
      >
        <Heading3 size={14} />
      </Button>

      <div className="w-px h-4 bg-zinc-200 mx-1 self-center" />

      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={cn("h-8 w-8 p-0 rounded-lg", editor.isActive("bulletList") ? "bg-zinc-200 text-zinc-900" : "text-zinc-500")}
      >
        <List size={14} />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={cn("h-8 w-8 p-0 rounded-lg", editor.isActive("orderedList") ? "bg-zinc-200 text-zinc-900" : "text-zinc-500")}
      >
        <ListOrdered size={14} />
      </Button>

      <div className="w-px h-4 bg-zinc-200 mx-1 self-center" />

      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editor.can().chain().focus().undo().run()}
        className="h-8 w-8 p-0 rounded-lg text-zinc-500"
      >
        <Undo size={14} />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editor.can().chain().focus().redo().run()}
        className="h-8 w-8 p-0 rounded-lg text-zinc-500"
      >
        <Redo size={14} />
      </Button>
    </div>
  );
};

export function TiptapEditor({ content, onChange, placeholder }: TiptapEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Link.configure({
        openOnClick: false,
      }),
    ],
    content: content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: "prose prose-zinc max-w-none min-h-[200px] border-none focus:outline-none p-6 text-sm font-medium text-zinc-900",
      },
    },
    immediatelyRender: false
  });

  return (
    <div className="w-full border border-zinc-200 rounded-2xl overflow-hidden bg-white focus-within:border-zinc-900 transition-all">
      <MenuBar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
}
