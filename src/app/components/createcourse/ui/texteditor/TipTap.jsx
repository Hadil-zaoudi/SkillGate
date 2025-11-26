import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Toolbar from "./ToolBar";
import Underline from "@tiptap/extension-underline";

const Tiptap = ({ onChange, content }) => {
  const handleChange = (newContent) => {
    onChange(newContent);
  };

  const editor = useEditor({
    extensions: [Underline, StarterKit],
    content: content,
    editorProps: {
      attributes: {
        class:
          "flex flex-col px-4 py-3 justify-start border-1 border-slate-100 text-gray-600 items-start w-full gap-3 font-medium text-[16px] pt-4 rounded-tl-md rounded-tr-md outline-none",
      },
    },
    onUpdate: ({ editor }) => {
      handleChange(editor.getHTML());
    },
  });

  return (
    <div className="min-w-lg px-4">
      <EditorContent style={{ whiteSpace: "pre-line" }} editor={editor} />
      <Toolbar editor={editor}  content={content}  />
    </div>
  );
};

export default Tiptap;