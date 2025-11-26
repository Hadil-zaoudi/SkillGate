"use client";

import ChapterCard from "@/app/components/LandingAuthentificated/ui/ChapterCard";
import Video from "next-video";
import Link from "next/link";
import { Suspense } from "react";
import { useParams } from "next/navigation";
import video from "@/../videos/get-started.mp4";
import { useEffect, useState } from "react";
import axios from "@/app/axiosHook/Axios";
import Image from "next/image";

export default function CourseInfo() {
  const { courseId } = useParams();

  const [courseData, setCourseData] = useState(null);

  useEffect(() => {
    if (courseId) {
      // Fetch course data when courseId changes
      async function fetchCourseData() {
        try {
          const response = await axios.get(`/courses/${courseId[0]}`);
          console.log("Course data:", response.data);
          setCourseData(response.data);
        } catch (error) {
          console.error("Error fetching course data:", error);
        }
      }

      fetchCourseData();
    }
  }, [courseId]);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="flex justify-center items-center flex-col p-6 sm:p-20 gap-4 z-10 font-bold">
        <div className="flex justify-center items-center w-[90%]">
          <div className="flex justify-between md:w-[100%] md:flex-row sm:flex-col sm:w-[90%] ">
            <div className="flex md:w-[40%] justify-center items-center ">
              <h1 className="text-2xl sm:text-4xl font-bold mb-5">
                {courseData?.titre || "Course Title"}
              </h1>
            </div>
            <p className="md:w-[40%] sm:w-[100%] text-gray-600 text-sm">
              {courseData?.description ||
                "Welcome to our UI/UX Design course! This comprehensive program will equip you with the knowledge and skills to create exceptional user interfaces (UI) and enhance user experiences (UX). Dive into the world of design thinking, wireframing, prototyping, and usability testing. Below is an overview of the curriculum"}
            </p>
            <div className="flex justify-center items-center">
              <Link
                className="underline"
                href={`/courses/courseDetails/${courseId}`}
              >
                course details {">"}
              </Link>
            </div>
          </div>
        </div>
        <hr />
        <div className="flex justify-center items-center w-full">
          <div className="w-[90%]">
            {courseData?.video ? (
              <Video src={courseData.video} alt="video">
                {courseData?.thumbnail && (
                  <Image
                    slot="poster"
                    src={courseData.thumbnail}
                    alt="thumbnail"
                    width={600}
                    height={200}
                    className=" w-full   h-full object-center object-fill"
                  />
                )}
              </Video>
            ) : (
              <Video
                src={
                  "https://res.cloudinary.com/dnzh24lxm/video/upload/v1738524202/s53z2skdov4ezupp1ree.mp4"
                }
                alt="video"
              />
            )}
          </div>
        </div>
        <hr />
        <div className="mt-10 items-center justify-center flex flex-row w-full">
          <ChapterCard id={courseId} />
        </div>
      </div>
    </Suspense>
  );
}
