"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import retry from "@/app/assets/icons/retry.svg";
import download from "@/app/assets/icons/down.svg";
import img from "@/app/assets/images/Score.png";
import Link from "next/link";
import {CircularProgress} from "@nextui-org/react";

export default function Score() {
  return (
    <div className="min-h-screen  flex flex-col items-center justify-center ">
      <div className="w-[50%] flex flex-col gap-y-4 rounded-lg ">
        <div className="text-2xl font-bold  ">Quiz Completed !</div>
        
        <Image src={img} alt="Score Image" className="w-full  " />
        
        <div className="text-xl font-medium mt-4">
          Your final score of Python basics course is <span className="text-green-600 font-bold">100%</span>
        </div>
        
        <div className="flex justify-between bg-gray-100 p-4 rounded-md ">
        <div className="flex-1 border-r border-gray-400 flex flex-col justify-center items-center ">
        <CircularProgress
      color="success"
      showValueLabel={true}
      size="lg"
      value={90}
    />
          </div>
          
          <div className="flex-1 text-center border-r border-gray-400">
            <div className="text-xl font-bold">50</div>
            <div className="text-sm text-gray-600">QUESTIONS</div>
          </div>
          
          <div className="flex-1 text-center border-r border-gray-400">
            <div className="text-xl font-bold text-green-600">50</div>
            <div className="text-sm text-gray-600">CORRECT</div>
          </div>
          
          <div className="flex-1 text-center">
            <div className="text-xl font-bold text-red-600">0</div>
            <div className="text-sm text-gray-600">WRONG</div>
          </div>

          
        </div>
        
        <div className="flex justify-center gap-x-2">
          <button className="bg-[#00977D] px-4 rounded-lg text-white ">
            Save my score
          </button>
          <button className="bg-white border-2 flex justify-center items-center gap-x-2 border-black px-4 py-2 rounded-lg  ">
            <div>Download results</div>
            <Image className="w-6" src={download} alt="down" />
          </button>
          <Link href="/courses/BuyCourse/Quiz" className="bg-[#00977D] px-4 flex justify-center items-center gap-x-2  rounded-lg text-white ">
            <div>Try again</div>
            <Image className="w-5" src={retry} alt="tryagain" />
          </Link>
        </div>
      </div>
    </div>
  );
}
