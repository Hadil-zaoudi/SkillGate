"use client";
import { Input,Textarea  } from "@nextui-org/react";
import { Slider, Typography } from "@mui/material";
import React, { useState } from "react";
import { styled } from "@mui/system";



const PercentageSlider = styled(Slider)({
  color: "#00977D",
  height: 8,
  "& .MuiSlider-track": {
    border: "none",
  },
  "& .MuiSlider-thumb": {
    height: 24,
    width: 24,
    backgroundColor: "#00977D",
    border: "2px solid currentColor",
    "&:focus, &:hover, &.Mui-active, &.Mui-focusVisible": {
      boxShadow: "inherit",
    },
    "&::before": {
      display: "none",
    },
  },
  "& .MuiSlider-valueLabel": {
    lineHeight: 1.2,
    fontSize: 12,
    background: "unset",
    padding: 0,
    width: 32,
    height: 32,
    borderRadius: "50% 50% 50% 0",
    backgroundColor: "#00977D",
    transformOrigin: "bottom left",
    transform: "translate(50%, -100%) rotate(-45deg) scale(0)",
    "&::before": { display: "none" },
    "&.MuiSlider-valueLabelOpen": {
      transform: "translate(50%, -100%) rotate(-45deg) scale(1)",
    },
    "& > *": {
      transform: "rotate(45deg)",
    },
  },
});

export default function QuizSpecification() {
  const [value, setValue] = useState(50);

  const handleChange = (event, newValue) => {
    if (typeof newValue === "number") {
      setValue(newValue);
    }
  };

  return (
    <div className="pt-20">
      <h1>Quiz Specifications</h1>
      <div className="flex flex-col gap-6   ">
        <Textarea  placeholder="Quiz Description" size="lg" radius="none" />
        <div>
          <div className=" flex flex-row justify-between px-1">
            <Typography id="discrete-slider" gutterBottom>
              Passing Percentage
            </Typography>
            <span className="text-[#00977D]">{value + "%"}</span>
          </div>
          <PercentageSlider
            valueLabelDisplay="auto"
            aria-labelledby="discrete-slider"
            min={0}
            step={1}
            max={100}
            value={value}
            onChange={handleChange}
          />
        </div>
      </div>
    </div>
  );
}
