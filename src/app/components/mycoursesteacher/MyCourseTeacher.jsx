"use client";

import { useState, useEffect } from "react";

import TeacherCourseCard from "./ui/TeacherCourseCard";
import axios from "@/app/axiosHook/Axios";

export default function MyCourseTeacher() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        let token = null;
        while (!token) {
          const user = JSON.parse(localStorage.getItem("user"));
          token = user?.token;
          if (!token) {
            console.log("Waiting for token...");
            await new Promise((resolve) => setTimeout(resolve, 1000));
          }
        }

        console.log("Token 1:", token);
        const res = await axios.get("/formateurs/my-courses", {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          withCredentials: true,
        });
        console.log("Courses:", res);
        setCourses(res.data);
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };

    fetchCourses();
  }, []);

  return (
    <div className="flex flex-col gap-8 px-20 py-4 ">
      <h1 className="text-3xl font-bold ">My courses</h1>
      {courses.length > 0 ? (
        <div className="flex flex-row flex-wrap gap-12">
          {courses.map((course) => (
            <TeacherCourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-4 w-full">
          <p className=" items-center text-4xl font-normal">
            You don&#39;t have any courses yet.
          </p>
        </div>
      )}
    </div>
  );
}
