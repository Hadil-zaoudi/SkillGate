import { Link } from "@nextui-org/react";
import CourseCard from "./ui/CourseCard";

export default function RecommandedCourses() {
  return (
    <div className="flex flex-col p-20 gap-4 ">
      <h1 className="text-5xl font-bold ">
        Best <span className="text-[#00977D]">Recommended courses </span>{" "}
      </h1>
      <div className=" flex flex-1  justify-end w-[88%]">
        <Link className=" text-[#B4B4B4] text-xl " underline="always">
          View  all &gt;
        </Link>
      </div>
      <div className=" items-center justify-center flex">
        <div className=" flex flex-row justify-center items-center flex-wrap gap-x-8 gap-y-16 w-[90%] ">
          <CourseCard />
          <CourseCard />
          <CourseCard />
          <CourseCard />
          <CourseCard />
          <CourseCard />
        </div>
      </div>
    </div>
  );
}