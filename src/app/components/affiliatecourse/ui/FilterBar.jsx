"use client";
import { Button, Input } from "@nextui-org/react";
import SearchInputAffiliate from "./SearchInputAffiliate";
import { useState } from "react";

export default function FilterBar({ selected, setSelected }) {
  const startingpath = "/affiliatecourses";

  const handleButtonClick = (buttonName) => {
    setSelected(buttonName);
  };

  return (
    <div className="flex flex-row justify-between items-center px-[4%] ">
      <div className="flex flex-row gap-6">
        {["All", "New"/* , "Favorite" */].map((buttonName) => (
          <Button
            key={buttonName}
            size="lg"
            radius="none"
            className={`${
              selected === buttonName
                ? "bg-[#2F327D] text-[#E8FAF5]"
                : "bg-[#E8FAF5] text-[#2F327D]"
            } rounded-tl-2xl rounded-br-2xl`}
            onClick={() => handleButtonClick(buttonName)}
          >
            {buttonName}
          </Button>
        ))}
      </div>

      <SearchInputAffiliate startingpath={startingpath} />
    </div>
  );
}
