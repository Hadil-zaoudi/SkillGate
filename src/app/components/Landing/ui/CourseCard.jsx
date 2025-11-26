import { Button } from "@nextui-org/react";
import Image from "next/image";
import CourseImg from "./../../../assets/images/CourseImg.svg";
import { Chip } from "@nextui-org/react";
import { User } from "lucide-react";
import Link from "next/link";
export default function CourseCard() {
  return (
    <div className=" flex flex-col items-center justify-center shadow-lg pb-6 rounded-xl max-w-[23rem] hover:border-1 hover:border-[#EBA300] bg-white">
      <div className=" relative mb-3">
        <Image
          alt="Card background"
          className="z-0  object-cover rounded-b-none  "
          src={CourseImg}
        />

        <Chip
          startContent={<User size={18} className=" text-[#230F0F]" />}
          size="lg"
          className="absolute z-10 bottom-4  items-center text-[#00977D]  px-2 bg-white left-6 "
        >
          150
        </Chip>
      </div>

      <div className="flex flex-col max-w-xs px-4 gap-4">
        <p className="text-[#777795] text-sm font-semibold">1 - 28 July 2022</p>
        <h2 className=" text-2xl font-bold">
          Product Management Basic - Course
        </h2>
        <p className="text-[#777795] text-sm   font-medium">
          Product Management Masterclass, you will learn with Sarah Johnson -
          Head of Product Customer Platform Gojek Indonesia.
        </p>
        <div className="flex justify-between px-2  items-center">
          <span className=" text-[#FF0000] font-bold">$ 380</span>

          <Link
            href={`/courses/courseInfo/2`}
            className="bg-transparent rounded-lg cursor-pointer border-[#00977D] text-[#00977D] border-2 px-8 font-semibold p-2 transition duration-300 ease-in-out transform hover:scale-105 active:scale-95"
          >
            Show All
          </Link>
        </div>
      </div>
    </div>
  );
}
