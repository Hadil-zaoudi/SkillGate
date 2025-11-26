"use client";
import { Button } from "@nextui-org/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Progress } from "@nextui-org/react";
import circle from "@/app/assets/icons/circl.svg";
import start from "@/app/assets/icons/start.svg";
import CourseImg from "@/app/assets/images/CourseImg.svg";

export default function StartedCardCourse({
  courseTitle,
  courseDescription,
  courseImage,
  progressValue,
  videosCompleted,
  totalVideos,
}) {

  return (
    <div className="flex flex-col items-center justify-center shadow-lg pb-6 rounded-xl max-w-[20rem]  min-w-[18rem] hover:border-1 hover:border-[#EBA300]">
      <div className="relative mb-3">
        <Image
          alt="Card background"
          className="z-0 object-cover rounded-b-none"
          src={CourseImg || courseImage}
        />
        <Link
          href="/courses/BuyCourse"
          className="absolute bottom-[-24px] left-1/2 transform -translate-x-1/2 z-10"
        >
          <div className="relative">
            <Image src={circle} alt="circle" width={50} height={50} />
            <div className="absolute inset-0 bottom-[6px] flex items-center justify-center">
              <Image src={start} alt="start" width={16} height={16} />
            </div>
          </div>
        </Link>
      </div>
      <div className="flex flex-col max-w-xs px-4 gap-4">
        <h2 className="font-bold">{courseTitle}</h2>
        <p className="text-[#777795] text-[10pt] font-medium">
          {courseDescription}
        </p>
        <div className="flex justify-between items-center">
          <Progress
            aria-label="Loading..."
            color="success"
            size="md"
            value={progressValue}
          />
        </div>
        <div className="text-[10pt] text-gray-500">
          Videos {videosCompleted}/{totalVideos}
        </div>
      </div>
    </div>
  );
}
