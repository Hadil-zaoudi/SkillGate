"use client";
import { Button } from "@nextui-org/react";
import Image from "next/image";
import CourseImg from "@/app/assets/images/CourseImg.svg";
import Link from "next/link";
import { useState } from "react";
import { Progress } from "@nextui-org/react";
import circle from "@/app/assets/icons/circl.svg";
import start from "@/app/assets/icons/start.svg";

export default function CompletedCardCourse({
  courseTitle,
  courseDescription,
  courseImage,
  courseLink,
}) {
  const [data, setData] = useState(courseTitle);
  return (
    <div className="flex flex-col items-center justify-center shadow-lg pb-6 rounded-xl max-w-[18rem]   hover:border-1 hover:border-[#EBA300]">
      <div className="relative mb-3">
        <Image
          alt="Card background"
          className="z-0 object-cover rounded-b-none"
          src={CourseImg || courseImage}
        />
        <Link
          href={courseLink}
          className="absolute bottom-[-24px] left-1/2 transform -translate-x-1/2 z-10"
        ></Link>
      </div>
      <div className="flex flex-col max-w-xs px-4 gap-4">
        <h2 className="font-bold">{courseTitle}</h2>
        <p className="text-[#777795] text-[10pt] font-medium">
          {courseDescription}
        </p>
        <div className="flex justify-between gap-[10%] items-center">
          <div className="rounded-full text-[10pt] bg-[#c5f6ee] pl-5 pr-5 pt-1 pb-1 text-[#00977D]  ">
            Completed
          </div>

          <button className="bg-transparent flex  justify-center items-center ">
            <div className="text-[#00977D] text-[10pt] rounded-full pl-5 pr-5 pt-1 pb-1 border-2 border-[#00977D]">
              See
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
