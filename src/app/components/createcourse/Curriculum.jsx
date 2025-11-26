"use client";

import { Button } from "@nextui-org/react";
import { useState } from "react";
import CourseContent from "./ui/CourseContent";
import Image from "next/image";
import CourseLoading from "@/app/assets/images/CourseLoading.png";
import Link from "next/link";

export default function Curriculum() {
  const [showLoading, setShowLoading] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const handleSubmission = () => {
    setIsSaved(true);
    const interval = setInterval(() => {
      if (!isSaved) {
        clearInterval(interval);
        setShowLoading(true);
        setTimeout(() => {
          setShowLoading(false);
        }, 5000);
      }
    }, 100);
  };

  return (
    <div className="flex flex-col gap-6 px-6 pb-6">
      {!showLoading ? (
        <>
          <div className="flex flex-row justify-between items-center">
            <h1 className="text-2xl font-bold">Curriculum
            <span className=" block text-red-600 text-sm">
            Save First before Next and save{" "}  
          </span>
            </h1>
            <div className="flex flex-row gap-4">
              <Button
                radius="none"
                className="text-[#00977D] bg-white"
                size="md"
                onPress={() => {
                  setIsSaved(true);
                }}
              >
                Save
              </Button>
            </div>
          </div>

          <CourseContent isSaved={isSaved} setIsSaved={setIsSaved} />

          <div className="flex flex-row justify-between px-10 items-center">
            <Link
              radius="none"
              className="text-[#6E7485] p-4 px-7 border-1 border-gray-100 bg-white"
              size="md"
              href="/settings/createcourse/2"
            >
              Previous
            </Link>
            <Button
              radius="none"
              className="bg-[#00977D] text-white"
              size="lg"
              onPress={() => handleSubmission()}
            >
              Save & Publish
            </Button>
          </div>
        </>
      ) : (
        <div className="flex flex-col justify-center items-center gap-6  p-4">
          <Image src={CourseLoading} alt="CourseLoading" />
          <h1 className="text-3xl font-bold max-w-md text-center">
            Please Wait While your course is being published. This may take a
            few moments
          </h1>
          <h2>Do not referesh or Close this Screen</h2>
        </div>
      )}
    </div>
  );
}
