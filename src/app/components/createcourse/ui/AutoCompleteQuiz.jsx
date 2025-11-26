"use client";

import React, { useState } from "react";
import { Autocomplete, AutocompleteItem } from "@nextui-org/react";
import { Radio, RadioGroup } from "@nextui-org/react";

const animals = [
  { key: "cat", label: "Cat" },
  { key: "dog", label: "Dog" },
  { key: "bird", label: "Bird" },
  { key: "fish", label: "Fish" },
];

export default function AutoCompleteQuiz() {
  const [selected, setSelected] = useState(animals[0].key);

  return (
    <div className="flex flex-col gap-2 pt-6  justify-start ">
      {/* Autocomplete Section */}
      <h2 className=" text-xl font-bold">Select Course</h2>
      <Autocomplete
        selectedKey={selected}
        onSelectionChange={(key) => setSelected(key)}
        placeholder="Select Course"
        className=" row-span-2"
        radius="none"
      >
        {animals.map((animal) => (
          <AutocompleteItem key={animal.key}>{animal.label}</AutocompleteItem>
        ))}
      </Autocomplete>

      {/* Radio Group Section */}
      <RadioGroup
        label="Select your favorite animal"
        value={selected}
        onValueChange={(value) => setSelected(value)}
        color="success"
      >
        {animals.map((animal) => (
          <Radio key={animal.key} value={animal.key}>
            {animal.label}
          </Radio>
        ))}
      </RadioGroup>
    </div>
  );
}
