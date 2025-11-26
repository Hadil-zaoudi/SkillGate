import { Link } from "@nextui-org/react";
import CourseCard from "./ui/CourseCard";

import axios from "@/app/axiosHook/Axios";

//it's all courses

export default async function MyCourses() {
  let courses = [];

  try {
    const res = await axios.get("/courses");
    courses = res.data;
    console.log("courses", courses);
  } catch (error) {
    console.error("Failed to fetch courses:", error);
  }

  return (
    <div className="flex flex-col p-20 gap-4 ">
      <h1 className="text-5xl font-bold mb-8 ">
        Our <span className="text-[#00977D]">Course </span>{" "}
      </h1>
      {/*    <div className=" flex flex-1  justify-end w-[88%]">
        <Link href="/courses/all" className=" text-[#B4B4B4] text-xl " underline="always">
          View all &gt;
        </Link>
      </div> */}
      <div className=" items-center justify-center flex-row flex">
        <div className=" flex flex-row justify-center items-center flex-wrap gap-x-8 gap-y-16 w-[90%]  min-h-96 ">
          {courses.length > 0 ? (
            courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))
          ) : (
            <p className=" text-3xl">
              No courses found. Please check your connection status or Wait Slow Network.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
