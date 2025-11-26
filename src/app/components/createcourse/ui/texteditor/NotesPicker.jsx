"use client";

import React, { useState, useEffect } from "react";
import Tiptap from "./TipTap";
import { Button } from "@nextui-org/react";

const NotesPicker = ({ onChange }) => {
  const [content, setContent] = useState(
    "Enter your description <p></p><p></p>"
  );

  // Handle content change and notify parent
  const handleContentChange = (newContent) => {
    setContent(newContent);
    if (onChange) {
      onChange(newContent); // Notify parent of the change
    }
  };

  // Save content to localStorage (optional, if needed)
  const handleSave = () => {
    if (content === "Enter your description <p></p><p></p>") {
      return;
    }
    localStorage.setItem("myData", JSON.stringify(content));
  };

  // Load saved content from localStorage (optional, if needed)
  useEffect(() => {
    const savedContent = localStorage.getItem("myData");
    if (savedContent) {
      setContent(JSON.parse(savedContent));
    }
  }, []);

  return (
    <div className="py-4 w-full flex flex-col gap-2">
      <div className="text-lg pl-4 font-bold">Course Description</div>
      <Tiptap
        content={content}
        onChange={handleContentChange}
        onClick={handleSave}
      />
      {/* Optional: Add a save button if needed */}
    </div>
  );
};

export default NotesPicker;
