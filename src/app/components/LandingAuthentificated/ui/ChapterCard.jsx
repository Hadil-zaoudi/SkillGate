"use client";
import { Chip } from "@nextui-org/react";
import Image from "next/image";
import { CheckIcon } from "../ui/CheckIcon";
import course from "./../../../assets/images/course.svg";
import user from "./../../../assets/icons/user.svg";
import { Button } from "@nextui-org/react";
import Link from "next/link";
import timeIcon from "../../../assets/icons/Icon.svg";
import { useEffect, useState } from "react";
import axios from "@/app/axiosHook/Axios";

const Lectures = [
  {
    id: 1,
    title: "Introduction to UI/UX",
    duration: 10,
    position_in_course: 1,
  },
  {
    id: 2,
    title: "Design Thinking",
    duration: 15,
    position_in_course: 2,
  },
  {
    id: 3,
    title: "Wireframing",
    duration: 20,
    position_in_course: 3,
  },
  {
    id: 4,
    title: "Prototyping",
    duration: 25,
    position_in_course: 4,
  },
  {
    id: 5,
    title: "Usability Testing",
    duration: 30,
    position_in_course: 5,
  },
];
export default function ChapterCard({ id }) {
  const [lectures, setLectures] = useState(Lectures);
  const [courseId, setCourseID] = useState(id?.[0] || null);
  console.log("Course ID:", courseId);

  useEffect(() => {
    const fetchData = async () => {
      if (!courseId) return;

      try {
        const res = await axios.get(`/courses/${courseId}/lectures`, {
          withCredentials: true,
        });
        console.log("Lectures data:", res);
        setLectures(res?.data || []);
      } catch (error) {
        console.error("Error fetching lectures data:", error);
      }
    };

    fetchData();
  }, [courseId]);

  return (
    <div className="flex flex-col justify-center items-center w-full">
      {lectures.length === 0 ? (
        <p className="text-gray-500 mt-6">No lectures available yet.</p>
      ) : (
        <div className="flex flex-row justify-center items-center flex-wrap gap-x-8 gap-y-16 w-full xl:w-[80%]">
          {lectures
            .sort((a, b) => a.position_in_course - b.position_in_course)
            .map((lecture) => (
              <div
                key={lecture.id}
                className="flex flex-col items-center shadow-lg pb-6 rounded-xl w-[48%] gap-y-8"
              >
                <div className="w-full flex justify-end pt-8 pr-8 text-5xl text-gray-700">
                  {lecture.position_in_course}
                </div>
                <div className="w-[80%] text-center font-medium text-xl">
                  {lecture.title}
                </div>

                <div className="group rounded-xl h-[4.5rem] w-[80%] flex justify-center items-center border border-gray-200 hover:shadow-lg hover:border-amber-400">
                  <div className="flex items-center justify-between w-[90%]">
                    <div className="flex flex-col justify-center text-l">
                      <p className="font-semibold">{lecture.title}</p>
                      <p className="text-gray-500 text-sm">
                        Lecture {lecture.position_in_course}
                      </p>
                    </div>
                    <div className="flex bg-slate-100 group-hover:bg-amber-200 rounded-l justify-center h-[2rem] items-center w-[4.5rem]">
                      <div className="text-[10pt] flex items-center">
                        <Image
                          src={timeIcon}
                          alt="time icon"
                          className="mr-1"
                          width={16}
                          height={16}
                        />
                        {lecture.duration} mins
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
