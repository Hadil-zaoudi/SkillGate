import { Link } from "@nextui-org/react";
import CourseCard from "./ui/CourseCard";
import AllCourseCard from "../mycoursesteacher/ui/TeacherCourseCard";

export default function AllCourses() {
  return (
    <div className="flex flex-col p-6 sm:p-20 gap-4 ">
      <h1 className="text-3xl sm:text-5xl font-bold ">
        All <span className="text-[#00977D]">Courses </span>{" "}
      </h1>
      <div className=" flex flex-1  justify-end w-[88%]">
        <Link
          href="/courses"
          className=" text-[#B4B4B4] text-xl "
          underline="always"
        >
          Back &gt;
        </Link>
      </div>
      <div className=" items-center justify-center flex">
        <div className=" flex flex-row justify-center items-center flex-wrap gap-x-8 gap-y-16 w-[90%] ">
          <AllCourseCard />
          <AllCourseCard />
          <AllCourseCard />
          <AllCourseCard />
          <AllCourseCard />
          <AllCourseCard />
          <AllCourseCard />
        </div>
      </div>
    </div>
  );
}
