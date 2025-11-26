"use client"
import { Button } from "@nextui-org/react";
import Image from "next/image";
import CourseImg from "@/app/assets/images/CourseImg.svg";
import { Chip } from "@nextui-org/react";
import Link from "next/link";
import { useState } from "react";
import { User } from "lucide-react";
export default function CourseCardTeacher() {
  const [data,setData]=useState('Product Management Basic - Course')
  return (
    <div className=" flex flex-col items-center justify-center shadow-lg pb-6 rounded-xl max-w-[14rem] hover:border-1 hover:border-[#EBA300]">
      <div className=" relative mb-3">
        <Image
          alt="Card background"
          className="z-0  object-cover rounded-b-none  "
          src={CourseImg}
          
        />

        <Chip
          startContent={<User size={18} className=" text-[#230F0F]" />}
          variant="faded"
          color="success"
          className="absolute z-10 bottom-4 items-center justify-center text-[#00977D] pl-1 left-4 "
        >
          150
        </Chip>
      </div>

      <div className="flex flex-col max-w-xs px-4 gap-4">
        <p className="text-[#777795] text-sm font-semibold">1 - 28 July 2022</p>
        <h2 className=" font-bold">
          Product Management Basic - Course
        </h2>
        <p className="text-[#777795] text-[10pt]   font-medium">
          Product Management Masterclass, you will learn with Sarah Johnson -
          Head of Product Customer Platform Gojek Indonesia.
        </p>
        <div className="flex justify-between  items-center">
          <span className=" text-[#FF0000] text-[10pt] font-bold">$ 380</span>

          <Button className=" text-[18pt] mb-4  text-gray-600 bg-transparent ">
           
            . . .
          </Button>
        </div>
      </div>
    </div>
  );
}