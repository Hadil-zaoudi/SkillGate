import { Button } from "@nextui-org/react";
import Image from "next/image";
import CourseImg from "./../../../assets/images/CourseImg.svg";

import Link from "next/link";
export default function AffiateCard({ course }) {
  const { titre, sous_titre, thumbnail, affiliate_percentage, id } = course;
  return (
    <div className=" flex flex-col  shadow-lg  rounded-xl w-full  h-full    hover:border-1 hover:border-[#EBA300]">
      <div className=" relative mb-3 ">
        <Image
          alt="Card background"
          height={250}
          width={500}
          className="z-0  object-contain  w-full  rounded-t-xl   "
          src={thumbnail || CourseImg}
        />
      </div>

      <div className="flex flex-col h-full  justify-between pb-5  px-6 gap-5">
        <div className=" space-y-2">
          <h2 className=" text-2xl font-bold">{titre}</h2>
          <p className="text-[#777795] text-sm  line-clamp-1  font-medium">
            {sous_titre}
          </p>
        </div>

        <Link
          className="  w-full text-center py-2 text-[#2F327D] bg-[#2F327D]/40 cursor-pointer transition duration-300 ease-in-out transform hover:scale-105 active:scale-95"
          size="md"
          href={`/courses/courseDetails/test`}
        >
          {affiliate_percentage || "10%"} per sale
        </Link>
      </div>
    </div>
  );
}
