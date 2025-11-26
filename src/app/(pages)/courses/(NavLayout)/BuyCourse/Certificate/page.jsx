"use client";
import Image from "next/image";
import download from "@/app/assets/icons/downWhite.svg";
import correct from "@/app/assets/icons/correct.svg";
import certificate from "@/app/assets/images/certificate.png";
import user from "@/app/assets/images/userCertificate.png";
import Completed from "@/app/components/student/courses/Completed";
import { useEffect, useState } from "react";

export default function Certificate() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true); // Ensure this runs only on the client
  }, []);

  if (!isClient) return null;

  return (
    <div className="w-full p-4 pb-12 overflow-hidden gap-x-10 flex ">
      <div className="w-[40%] flex justify-center gap-x-2 ">
        <div className="flex h-28 w-28 relative">
          <Image src={user} alt="user" />
          <Image className="absolute ml-20" src={correct} alt="done" />
        </div>
        <div className="flex flex-col gap-y-3 w-[50%]">
          <div className="font-bold">Completed by</div>
          <div>
            October 10,2024 21 hours approximately Grade Achieved: 80% this
            user &apos;s account is verified. Knowlo certifies their successful
            completion of Product Management Basic
          </div>
          <div>
            <Completed />
          </div>
        </div>
      </div>

      <div className=" flex flex-col justify-center items-center gap-y-4">
        <Image src={certificate} alt="certificate" />
        <button className=" px-5 py-2 rounded-lg bg-gradient-to-r from-[#C89856B8] via-[#be10ea21] to-[#C89856B8] bg-[length:200%_200%] hover:bg-[position:100%_0%]  transition-all duration-500 ">
          <div className="flex gap-x-2">
            <Image className="w-6" src={download} alt="download" />
            <div className="text-white"> Download Certificate</div>
          </div>
        </button>
      </div>
    </div>
  );
}
