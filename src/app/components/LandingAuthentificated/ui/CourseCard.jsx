"use client";
import { Button } from "@nextui-org/react";
import Image from "next/image";
import CourseImg from "./../../../assets/images/CourseImg.svg";
import { User } from "lucide-react";
import { Chip } from "@nextui-org/react";
import Link from "next/link";
import { useState } from "react";
export default function CourseCard({ course }) {
  const {
    id: course_id,
    titre: title,
    description,
    prix: price,
    created_at: date,
    thumbnail: image,
  } = course;

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    const dateObj = new Date(dateString);
    return dateObj.toLocaleDateString("en-GB", options);
  };

  const formattedDate = formatDate(date);
  return (
    <div className="flex flex-col flex-1 items-center justify-center shadow-lg pb-6 rounded-xl max-w-[26rem] hover:border-1 hover:border-[#EBA300]">
      <div className="relative mb-3 w-full md:min-w-[25rem] z-10 rounded-t-xl">
        <Image
          alt="Card background"
          height={300}
          width={500}
          className="z-0 max-h-[13rem] w-full rounded-xl rounded-b-none object-center object-cover"
          src={CourseImg}
        />

        <Chip
          startContent={<User size={18} className="text-[#230F0F]" />}
          size="lg"
          className="absolute z-10 bottom-4 items-center text-[#00977D] px-2 bg-white left-6"
        >
          150
        </Chip>
      </div>

      <div className="flex flex-col w-[22rem] px-4 gap-4">
        <p className="text-[#777795] text-sm font-semibold">
          {formattedDate || "1 - 28 July 2022"}
        </p>
        <h2 className="text-[1.5rem] font-bold whitespace-nowrap overflow-hidden text-ellipsis tracking-tighter ">
          {title || "Product Management Basic - Course"}
        </h2>
        <p className="text-[#777795] text-sm min-h-20 font-medium">
          {description ||
            " Product Management Masterclass, you will learn with Sarah Johnson - Head of Product Customer Platform Gojek Indonesia."}
        </p>
        <div className="flex justify-between px-2 items-center">
          <span className="text-[#FF0000] font-bold">{price || "$ 380"}</span>

          <Link
            href={`/courses/courseInfo/${encodeURIComponent(course_id)}`}
            className="bg-transparent rounded-lg cursor-pointer border-[#00977D] text-[#00977D] border-2 px-8 font-semibold p-2 transition duration-300 ease-in-out transform hover:scale-105 active:scale-95"
          >
            Show All
          </Link>
        </div>
      </div>
    </div>
  );
}
