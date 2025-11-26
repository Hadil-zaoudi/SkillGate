"use client";

import SearchNotif from "@/app/components/student/notification/SearchNotif";
import Started from "@/app/components/student/courses/Started";
import Completed from "@/app/components/student/courses/Completed";
import { useState, useEffect } from "react";
import axios from "@/app/axiosHook/Axios";
import jwt from "jsonwebtoken";
import StartedCardCourse from "@/app/components/student/courses/ui/StartedCardCourse";
import CompletedCardCourse from "@/app/components/student/courses/ui/CompletedCardCourse";

const coursesstarted = [
  {
    courseTitle: "Course 1",
    courseDescription: "Description 1",
    courseImage: "/images/courses/course1.jpg",
    progressValue: 50,
    videosCompleted: 5,
    totalVideos: 10,
  },
  {
    courseTitle: "Course 2",
    courseDescription: "Description 2",
    courseImage: "/images/courses/course2.jpg",
    progressValue: 75,
    videosCompleted: 7,
    totalVideos: 10,
  },
  {
    courseTitle: "Course 3",
    courseDescription: "Description 3",
    courseImage: "/images/courses/course3.jpg",
    progressValue: 100,
    videosCompleted: 10,
    totalVideos: 10,
  },
  {
    courseTitle: "Course 4",
    courseDescription: "Description 4",
    courseImage: "/images/courses/course4.jpg",
    progressValue: 100,
    videosCompleted: 10,
    totalVideos: 10,
  },
  {
    courseTitle: "Course 5",
    courseDescription: "Description 5",
    courseImage: "/images/courses/course5.jpg",
    progressValue: 100,
    videosCompleted: 10,
    totalVideos: 10,
  },
];

const courseCompleted = [
  {
    courseTitle: "Course 1",
    courseDescription: "Description 1",
    courseImage: "/images/courses/course1.jpg",
    courseLink: "courses/courseInfo/12",
  },
  {
    courseTitle: "Course 2",
    courseDescription: "Description 2",
    courseImage: "/images/courses/course2.jpg",
    courseLink: "courses/courseInfo/12",
  },
  {
    courseTitle: "Course 3",
    courseDescription: "Description 3",
    courseImage: "/images/courses/course3.jpg",
    courseLink: "courses/courseInfo/12",
  },
  {
    courseTitle: "Course 4",
    courseDescription: "Description 4",
    courseImage: "/images/courses/course4.jpg",
    courseLink: "courses/courseInfo/12",
  },
  {
    courseTitle: "Course 5",
    courseDescription: "Description 5",
    courseImage: "/images/courses/course5.jpg",
    courseLink: "courses/courseInfo/12",
  },
];

export default function MyCourses() {
  const [activeLink, setActiveLink] = useState("started");
  const [courses, setCourses] = useState([]);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const fetchUserId = () => {
      if (typeof window !== "undefined") {
        const userToken = localStorage.getItem("user");
        const decodedToken = userToken
          ? jwt.decode(JSON.parse(userToken)?.token)
          : null;
        setUserId(decodedToken?.id);
      }
    };

    const fetchData = async () => {
      try {
        const res = await axios.get(`/apprenant/courses`, {
          withCredentials: true,
        });
        setCourses(res.data);
      } catch (error) {
        console.error("Error fetching courses data:", error);
      }
    };

    fetchUserId();
    fetchData();
  }, []);

  const handleLinkClick = (link) => {
    setActiveLink(link);
  };

  return (
    <div className="w-full flex justify-center items-center pb-5">
      <div className="flex flex-col gap-y-3 w-[90%] rounded-lg shadow-lg">
        <div className="flex w-full p-3 justify-between">
          <div className="w-[40%]">
            <SearchNotif />
          </div>
        </div>
        <div className="w-full p-3">
          <div className="flex">
            <button
              onClick={() => handleLinkClick("started")}
              className={
                activeLink === "started"
                  ? "border-gray-500 w-1/2 text-[#00977D] border-b-2 pl-4 pb-2"
                  : "border-transparent w-1/2 pl-4 pb-2"
              }
            >
              Started
            </button>
            <button
              onClick={() => handleLinkClick("completed")}
              className={
                activeLink === "completed"
                  ? "border-gray-500 w-1/2 text-[#00977D] border-b-2 pl-4 pb-2"
                  : "border-transparent w-1/2 pl-4 pb-2"
              }
            >
              Completed
            </button>
          </div>
        </div>
        <div className="w-full flex gap-x-4 flex-wrap gap-y-4 justify-center mt-3 pb-10">
          {courses.length !== 0 ? (
            <>
              {activeLink === "started" &&
                courses.map((course) => (
                  <StartedCardCourse key={course.courseTitle} {...course} />
                ))}
              {activeLink === "completed" &&
                courses.map((course) => (
                  <CompletedCardCourse
                    key={course.courseTitle}
                    courseTitle={course.courseTitle}
                    courseDescription={course.courseDescription}
                    courseImage={course.courseImage}
                    courseLink={course.courseLink}
                  />
                ))}
            </>
          ) : (
            <>
              {activeLink === "started" &&
                coursesstarted.map((course) => (
                  <StartedCardCourse key={course.courseTitle} {...course} />
                ))}

              {activeLink === "completed" &&
                courseCompleted.map((course) => (
                  <CompletedCardCourse
                    key={course.courseTitle}
                    courseTitle={course.courseTitle}
                    courseDescription={course.courseDescription}
                    courseImage={course.courseImage}
                    courseLink={course.courseLink}
                  />
                ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
