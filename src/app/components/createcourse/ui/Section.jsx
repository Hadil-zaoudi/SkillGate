"use client";
import { useState } from "react";
import { Button, Input } from "@nextui-org/react";
import { Plus, Trash } from "lucide-react";

export default function Section({ title, onChange }) {
  const [inputs, setInputs] = useState([{ id: 0, value: "" }]);

  // Add a new input field
  const addNewInput = () => {
    if (inputs.length < 8) {
      const newInput = { id: inputs.length, value: "" };
      setInputs([...inputs, newInput]);
      notifyParent(); // Notify parent of the change
    }
  };

  // Delete an input field
  const deleteInput = (index) => {
    const updatedInputs = inputs.filter((_, i) => i !== index);
    setInputs(updatedInputs);
    notifyParent(); // Notify parent of the change
  };

  // Handle input change
  const handleInputChange = (index, value) => {
    const updatedInputs = inputs.map((input, i) =>
      i === index ? { ...input, value } : input
    );
    setInputs(updatedInputs);
    notifyParent(); // Notify parent of the change
  };

  // Notify parent of changes
  const notifyParent = () => {
    if (onChange) {
      const values = inputs.map((input) => input.value).filter((value) => value.trim() !== "");
      onChange(values);
    }
  };

  return (
    <div key={title} className="flex flex-col gap-4 pt-2">
      <div className="flex flex-row justify-between items-center">
        <h2 className="text-lg font-semibold">
          {title + ` (${inputs.length}/8)`}
        </h2>
        <Button
          className="text-[#00977D] items-center gap-2 bg-white"
          size="md"
          onPress={addNewInput}
          startContent={<Plus size={18} className="object-top" />}
        >
          Add New
        </Button>
      </div>
      {inputs.map((input, index) => (
        <div key={input.id} className="flex items-center gap-2">
          <Input
            radius="none"
            label={"0" + (index + 1)}
            labelPlacement="outside"
            placeholder={`Enter ${title.toLowerCase()}`}
            className="w-full"
            variant="bordered"
            size="lg"
            value={input.value}
            onChange={(e) => handleInputChange(index, e.target.value)}
          />
          <Button
            className="text-red-500 items-center gap-2 text-sm bg-white mt-[2%]"
            size="sm"
            onPress={() => deleteInput(index)}
            startContent={<Trash size={28} className="object-top" />}
          >
            Delete
          </Button>
        </div>
      ))}
    </div>
  );
}