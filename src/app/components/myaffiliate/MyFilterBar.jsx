"use client";
import { Button } from "@nextui-org/react";
import SearchInputAffiliate from "../affiliatecourse/ui/SearchInputAffiliate";
import { useState } from "react";

export default function MyFilterBar() {
  const [selected, setSelected] = useState("All");

  const handleButtonClick = (buttonName) => {
    setSelected(buttonName);
  };
  const startingpath="/myaffiliate";
  return (
    <div className="flex flex-row justify-end items-center px-[4%] ">
      <SearchInputAffiliate  startingpath={startingpath}/>
    </div>
  );
}
