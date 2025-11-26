import { Button } from "@nextui-org/react";
import Image from "next/image";
import CourseImg from "./../../../assets/images/CourseImg.svg";
import { Chip } from "@nextui-org/react";
import Link from "next/link";
import { User } from "lucide-react";
export default function TeacherCourseCard({ course }) {
  const { id, titre, sous_titre, thumbnail } = course;

  return (
    <div className=" flex flex-col items-center justify-start shadow-lg  rounded-xl max-w-[23rem]    hover:border-1 hover:border-[#EBA300]">
      <div className=" relative mb-3 w-full md:min-w-[22.8rem] z-10 rounded-t-xl">
        <Image
          alt="Card background"
          height={200}
          width={500}
          className="z-0  max-h-[13rem] w-full rounded-xl rounded-b-none object-center object-cover     "
          src={thumbnail || CourseImg}
        />

        <Chip
          startContent={<User size={18} className=" text-[#230F0F]" />}
          variant="faded"
          className="absolute z-10 bottom-4 items-center text-[#00977D] justify-center  pl-2 left-4 "
        >
          150
        </Chip>
      </div>

      <div className="flex flex-col max-w-xs w-[20rem] h-[8.5rem] px-4 gap-3">
        <p className="text-[#777795] text-sm ">1 - 28 July 2022</p>
        <h2 className=" text-2xl font-bold h-[3.5rem] text-clip">
          {titre || "Product Management Basic - Course"}
        </h2>
        <p className="text-[#777795] text-sm  line-clamp-2  min-h-20 font-medium  whitespace-nowrap overflow-hidden text-ellipsis tracking-tighter">
          {sous_titre ||
            " Product Management Masterclass, you will learn with Sarah Johnson -Head of Product Customer Platform Gojek Indonesia."}
        </p>
      </div>
      <div className=" flex w-full justify-end items-center p-3 ">
        <Link
          className=" bg-transparent text-sm  rounded-lg    cursor-pointer   border-[#00977D] text-[#00977D]  border-2 px-6 font-semibold  py-[0.5rem] transition duration-300 ease-in-out transform hover:scale-105 active:scale-95"
          size="md"
          href={`/courses/courseDetails/${id}`}
        >
          See My Course
        </Link>
      </div>
    </div>
  );
}
