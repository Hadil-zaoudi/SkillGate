"use client";

import { Button, Input, Select, SelectItem } from "@nextui-org/react";
import Image from "next/image";
import Search from "@/app/assets/icons/Search.svg";


export default function SearchInput() {
  return (
    <Input
      placeholder="Search "
      size="lg"
      radius="full"
      aria-label="course Input"
      className="max-w-xl hidden lg:flex flex-1  px-[1%] "
      classNames={{
        input: "placeholder:text-gray-500  placeholder:text-sm ",
        inputWrapper: "pr-1  bg-[#FAFAFA80]/50 ",
        innerWrapper: "px-0 ",
        trigger: "px-0 ",
      }}
      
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