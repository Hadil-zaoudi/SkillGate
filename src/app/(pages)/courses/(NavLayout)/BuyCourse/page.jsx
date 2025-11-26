"use client";
import { Checkbox } from "@nextui-org/react";
import { Progress } from "@nextui-org/react";
import { Suspense, useState } from "react";
import Image from "next/image";
import clock from "@/app/assets/icons/Clock.svg";
import play from "@/app/assets/icons/PlayCircle.svg";
import fleche from "@/app/assets/icons/ArrowLeft.svg";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import profile2 from "@/app/assets/images/Image.png";
import circle from "@/app/assets/icons/circle.svg";
import user from "@/app/assets/icons/Users.svg";
import star from "@/app/assets/icons/Star.svg";
import avatar from "@/app/assets/images/Avatar.png";
import AttacheFiles from "@/app/components/LandingAuthentificated/AttachFiles";
import Comments from "@/app/components/LandingAuthentificated/ui/Comments";
import Feedback from "@/app/components/LandingAuthentificated/ui/Feedback";
import down from "@/app/assets/icons/down.svg";
import Video from "next-video";
import test from "@/../videos/get-started.mp4";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@nextui-org/react";
import { useRouter } from "next/navigation";

const BuyCourse = () => {
  /*  const searchParams = useSearchParams(); */
  /*   const data = searchParams.get("data"); */
  //will beturned into dynamic route
  const [isExpanded, setIsExpanded] = useState(false);
  const [checkedCourses, setCheckedCourses] = useState([]);

  const toggleText = () => {
    setIsExpanded(!isExpanded);
  };

  const courseContents = [
    { id: 1, title: "Practice Design Like an Artist", time: "51m" },
    { id: 2, title: "Practice Design Like an Artist", time: "51m" },
    { id: 3, title: "Practice Design Like an Artist", time: "51m" },
    { id: 4, title: "Practice Design Like an Artist", time: "51m" },
    { id: 5, title: "Practice Design Like an Artist", time: "51m" },
    { id: 6, title: "Practice Design Like an Artist", time: "51m" },
    { id: 7, title: "Practice Design Like an Artist", time: "51m" },
    { id: 8, title: "Quiz", time: "51m" },
  ];

  const handleChange = (id) => {
    setCheckedCourses((prevCheckedCourses) => {
      const updatedCourses = [...prevCheckedCourses];
      updatedCourses[id] = !updatedCourses[id];
      return updatedCourses;
    });
  };
  const router = useRouter();

  const routeQuiz = (title) => {
    if (title === "Quiz") {
      router.push("/courses/BuyCourse/Quiz");
    }
    console.log(title);
  };

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="flex flex-col w-[100%] justify-center items-center overflow-hidden gap-y-6 ">
        <div className="bg-[#FFFAF5] w-[90%] rounded-lg flex md:flex-row justify-between items-center sm:flex-col">
          <div className="flex md:w-[60%] pl-2 sm:w-[80%]  justify-end items-center pt-6 pb-6">
            <div className="rounded-full md:w-[7%] sm:w-[15%] h-[3rem] mr-6 bg-white flex items-center justify-center">
              <Link
                /*   href={`/courses/courseInfo/courseDetails?data=${encodeURIComponent(
                  data
                )}`} */
                href="/courses/courseInfo/"
              >
                <Image src={fleche} alt="fleche" />
              </Link>
            </div>
            <div>
              <div className="font-poppins ">
                Complete Website Responsive Design: from Figma to Webflow to
                Website Design
              </div>
              <div className="md:w-[40%] sm:w-[70%]  ">
                <div className="flex justify-around mt-2">
                  <div className="flex">
                    <div className="mr-1 mt-[1.3%]">
                      <Image src={play} alt="play" />
                    </div>
                    <div>202 lectures</div>
                  </div>
                  <div className="flex">
                    <div className="mr-1 mt-[1.3%]">
                      <Image src={clock} alt="clock" />
                    </div>
                    <div>19h 37min</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-around md:w-[30%] sm:w-[50%] sm:mb-3 sm:gap-x-2 ">
            <button className="text-[#00977D] md:w-[40%] sm:w-[60%] h-[3rem] bg-white ">
              <div>Write A Review</div>
            </button>
            <button className="bg-[#00977D] md:w-[40%] sm:w-[60%] h-[3rem] text-white ">
              <div>Next Lecture</div>
            </button>
          </div>
        </div>

        <div className="md:flex w-[90%] md:flex-row sm:flex sm:flex-col ">
          <div className="flex flex-col md:w-[60%] sm:w-full">
            <div className="mt-10 w-[99%]">
              <Video src={test} alt="video" />
            </div>
            <div className="flex justify-between mt-5 ">
              <div className="font-bold">2. Users</div>
              <button>
                <Image className="mr-2" src={down} alt="download" />
              </button>
            </div>
            <div className="mt-4 ">
              <div className="flex mb-3 items-center ">
                <Image className="mr-2" src={avatar} alt="avtr" />{" "}
                <div className="text-[8pt] font-bold">Instructor name</div>
              </div>
            </div>
            <div className="mb-3">Course Instructor</div>

            <div className="w-[90%] pb-5 border-1  flex  items-center ">
              <Dropdown className="m-6 w-[15%]">
                <DropdownTrigger>
                  <Image
                    src={profile2}
                    alt="profile"
                    className=" cursor-pointer w-[20%] p-3"
                  />
                </DropdownTrigger>
                <DropdownMenu aria-label="Link Actions">
                  <DropdownItem key="Profile" href="/courses/teacherProfile">
                    Profile
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
              <div className="w-[80%]">
                <div className="font-bold mb-1 mt-3">Instructor</div>
                <div className="text-gray-500">
                  Web designer & Best-Selling Instructor
                </div>
                <div className="md:flex md:flex-row sm:flex sm:flex-col justify-around text-[11pt] mt-2">
                  <div className="flex">
                    {" "}
                    <div className="mr-2">
                      <Image src={star} alt="cmntr2" />
                    </div>{" "}
                    <div className="mr-1"> 4.9 </div>{" "}
                    <div className="text-gray-500">Course rating</div>
                  </div>
                  <div className="flex">
                    {" "}
                    <div className="mr-2">
                      <Image src={user} alt="caamntr" />
                    </div>{" "}
                    <div className="mr-1"> 222,222 </div>
                    <div className="text-gray-500">Students</div>
                  </div>
                  <div className="flex">
                    {" "}
                    <div className="mr-2">
                      <Image src={circle} alt="cfmntr" />
                    </div>
                    <div className="mr-1"> 09 </div>{" "}
                    <div className="text-gray-500">Courses</div>
                  </div>
                </div>
                <div className="h-auto relative mt-3 text-[10pt] text-gray-500">
                  <p
                    className={`overflow-hidden ${
                      !isExpanded ? "line-clamp-3" : ""
                    }`}
                  >
                    One day Vako had enough with the 9-to-5 grind, or more like
                    9-to-9 in his case, and quit his job, or more like got
                    himself fired from his own startup. He decided to work on
                    his dream: be his own boss, travel the world, only do the
                    work he enjoyed...
                    {isExpanded && (
                      <>
                        He started his journey by meeting new people and
                        exploring different cultures. He felt more alive than
                        ever and realized that living his dream was possible. No
                        longer constrained by a desk job, he embraced freedom
                        and creativity.
                      </>
                    )}
                  </p>
                  <span
                    className="bottom-0 right-0 text-blue-500 cursor-pointer"
                    onClick={toggleText}
                  >
                    {isExpanded ? "Read less" : "Read more"}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-5 font-bold text-[14pt]">Attach Files (05)</div>
            <div className="w-[100%] mt-4 flex flex-col gap-y-2">
              <AttacheFiles />
              <AttacheFiles />
              <AttacheFiles />
              <AttacheFiles />
              <AttacheFiles />
            </div>

            <div className="font-bold mt-8 text-lg mb-5">Comments (200)</div>
            <div className="flex flex-col gap-y-2">
              <Comments />
            </div>
            <div className="font-bold mb-5 mt-4 text-[14pt]">
              Students Feedback
            </div>
            <div>
              <Feedback />
            </div>
          </div>

          <div className="md:w-[40%] sm:w-full flex justify-center">
            <div className="w-[100%] mt-8 flex flex-col items-center">
              <div className="flex w-[90%] justify-between">
                <div className="text-[14pt] font-bold">Course Contents</div>
                <div className=" text-[14pt]">
                  <p className="text-[#23BD33]">15% Complete</p>
                </div>
              </div>
              <div className="w-[90%] mt-3 mb-3">
                <Progress aria-label="Loading..." color="success" value={15} />
              </div>
              <div className="w-[90%] border-2 overflow-hidden border-gray-200 flex flex-col items-center">
                {courseContents.map((course, index) => (
                  <button
                    key={course.id}
                    onClick={() => routeQuiz(course.title)}
                    className={`flex min-w-max focus:bg-gray-100 hover:cursor-pointer w-[100%] h-[3.5rem] border-1 border-gray-200 justify-between items-center ${
                      checkedCourses[index] ? "bg-gray-100" : ""
                    }`}
                  >
                    <div className="flex ml-5 items-center">
                      <Checkbox
                        color="warning"
                        radius="none"
                        checked={checkedCourses[index]}
                        onChange={() => handleChange(index)}
                      />
                      <label
                        className={`ml-2  ${
                          checkedCourses[index]
                            ? "text-orange-500"
                            : "text-black"
                        }`}
                      >
                        <p className="text-[10pt]">{course.title}</p>
                      </label>
                    </div>
                    <div className="flex mr-5">
                      <Image
                        src={clock}
                        alt="Clock icon"
                        className="mr-2  mt-[1.3%]"
                      />
                      <div className="text-gray-500 text-[10pt]">
                        {course.time}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              <div className="pt-4 pb-4 ">
                After finishing all courses you will get a certificate
              </div>
              <Link
                href="/courses/BuyCourse/Certificate"
                className="relative sm:mb-5 overflow-hidden bg-gray-300 flex justify-center items-center w-[40%] h-[3rem] rounded-full text-gray-600 group"
              >
                <div className="z-10 transition-colors text-[11pt] duration-500 group-hover:text-black">
                  My certificate
                </div>
                <div className="absolute inset-0 bg-green-500 transform scale-x-0 group-hover:scale-x-100 transition-all duration-1000 origin-left h-full"></div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Suspense>
  );
};

export default BuyCourse;
