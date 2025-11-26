"use client";

import { Button, Input, Select, SelectItem } from "@nextui-org/react";
import Image from "next/image";
import Search from "./../../../assets/icons/Search.svg";

const animals = ["Cat", "Dog", "Bird", "Fish"];

export default function SearchInput() {
  return (
    <Input
      placeholder="Search courses"
      size="lg"
      radius="full"
      aria-label="course Input"
      className="max-w-xl hidden lg:flex flex-1  px-[1%] "
      classNames={{
        input: "placeholder:text-[#08080870] placeholder:text-lg ",
        inputWrapper: "pr-1  bg-[#FAFAFA80]/50 ",
        innerWrapper: "px-0 ",
        trigger: "px-0 ",
      }}
      endContent={
        <div className="items-center ">
          <Button
            radius="full"
            aria-label="SearchBtn"
            className="bg-white/60 xl:flex hidden border-[#00977D6E]/50 border-2 text-[#00977DE3]/90  text-lg "
          >
            Categories &gt;
          </Button>
        </div>
      }
      startContent={
        <Image
          alt="Search Icon"
          src={Search}
          width={22}
          className="mr-3 text-md  "
        />
      }
    />
  );
}