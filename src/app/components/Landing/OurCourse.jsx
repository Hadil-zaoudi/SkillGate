
import { Link } from "@nextui-org/react";
import CourseCard from "./ui/CourseCard";

export default function OurCourse() {
  return (
    <div className="flex flex-col  p-6 sm:p-20 gap-4 ">
      <h1 className="text-3xl sm:text-5xl font-bold ">
        Our <span className="text-[#00977D]">Course </span>{" "}
      </h1>
    <div className=" flex flex-1  justify-end mb-1 w-[82%] sm:w-[89%]">
        <Link
          className=" text-[#767676] text-lg sm:text-2xl "
          underline="always"
        >
          View more &gt;
        </Link>
      </div>
      <div className=" items-center justify-center flex">
        <div className=" flex flex-row justify-center items-center flex-wrap gap-x-8 gap-y-16  xs:w-[90%] xl:w-[80%] ">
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
