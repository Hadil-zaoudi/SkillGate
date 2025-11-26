"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useState } from "react";
import { Button } from "@nextui-org/react";

const DateNavigator = () => {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const [currentMonthIndex, setCurrentMonthIndex] = useState(8); // Start with September (index 8)

  const handlePrev = () => {
    setCurrentMonthIndex((prevIndex) => (prevIndex === 0 ? 11 : prevIndex - 1));
  };

  const handleNext = () => {
    setCurrentMonthIndex((prevIndex) => (prevIndex === 11 ? 0 : prevIndex + 1));
  };

  return (
    <div className="flex flex-row items-center justify-center font-sans text-lg gap-2.5">
      <Button
        isIconOnly
        size="sm"
        onPress={handlePrev}
        className="bg-slate-50 border-none cursor-pointer  text-gray-700"
      >
        <ChevronLeft />
      </Button>
      <span className="text-gray-700 w-[4.9rem] text-center ">
        {months[currentMonthIndex]}{" "}
      </span>
      <Button
        isIconOnly
        onPress={handleNext}
        size="sm"
        className="bg-slate-50 border-none cursor-pointer  text-gray-700"
      >
        <ChevronRight />
      </Button>
    </div>
  );
};

export default DateNavigator;
