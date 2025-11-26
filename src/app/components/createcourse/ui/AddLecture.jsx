"use client";

import React, { useState } from "react";
import { Button, Input } from "@nextui-org/react";
import { Plus } from "lucide-react";

export default function AddLectureComponent({ onAddLecture }) {
  const [newLectureName, setNewLectureName] = useState("");

  const handleAddClick = () => {
    if (newLectureName.trim()) {
      onAddLecture(newLectureName);
      setNewLectureName(""); // Clear input field after adding
    }
  };

  return (
    <div className="py-4 px-2 flex flex-row items-center  gap-2">
      <Input
        radius="sm"
        size="lg"
        placeholder="Enter new lecture name"
        value={newLectureName}
        onChange={(e) => setNewLectureName(e.target.value)}
        className=" max-w-xs "
        variant="bordered"
      />
      <Button
        size="md"
        className="bg-white gap-1 border-1 border-[#00977D] text-[#00977D]"
        onPress={handleAddClick}
        radius="sm"
        startContent={<Plus size={18} />}
      >
        Add Lecture
      </Button>
    </div>
  );
}
