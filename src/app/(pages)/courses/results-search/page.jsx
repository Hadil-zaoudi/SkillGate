import Navbar from "@/app/components/LandingAuthentificated/Navbar";
import axios from "axios";
import CourseCard from "@/app/components/LandingAuthentificated/ui/CourseCard";

const coursesSearch = [
  {
    id: 12,
    name: "Java",
    description:
      "Learn the basics of Java.Learn the basics of Java.Learn the basics of Java.Learn the basics of Java.",
  },
  {
    id: 11,
    name: "Java",
    description:
      "Learn the basics of Java.Learn the basics of Java.Learn the basics of Java.Learn the basics of Java.",
  },
  {
    id: 10,
    name: "Java",
    description:
      "Learn the basics of Java.Learn the basics of Java.Learn the basics of Java.Learn the basics of Java.",
  },
  {
    id: 1,
    name: "React",
    description:
      "Learn the basics of React.Learn the basics of React.Learn the basics of React.Learn the basics of React.Learn the basics of React.",
  },
];

export default async function SearchResults({ searchParams }) {
  const query = (await searchParams).query;
  const res = await axios.get(
    `http://localhost:3000/courses/search?query=${query}`
  );
  const coursesSearch = await res.data;

  return (
    <>
      <Navbar query={query} />
      <div className="flex flex-col p-6 sm:p-20 gap-8">
        <h1 className="text-3xl pl-[4%] sm:text-5xl font-bold">
          {coursesSearch.length} Search results for{" "}
          <span className="text-[#00977D]">
            &quot; {query?.toLocaleUpperCase()} &quot;
          </span>
        </h1>
        <div className="flex flex-1 justify-end mb-1 w-[91%] sm:w-[89%]"></div>
        <div className="items-center justify-center flex">
          <div className="flex flex-row justify-center items-center flex-wrap gap-x-8 gap-y-10 xs:w-[90%] xl:w-[88%] min-h-96">
            {coursesSearch.length > 0 ? (
              coursesSearch.map((course) => (
                <CourseCard course={course} key={course.id} />
              ))
            ) : (
              <p className="font-bold text-3xl">No courses found.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
