"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import score from "@/app/assets/icons/result.svg"

export default function FinalSubmit() {
  const router = useRouter();

  const handleNext = () => {
    router.push("/courses/BuyCourse/Quiz/Score");
  };

  return (
    <div className="p-32 flex flex-col items-center justify-center ">
      <div className="text-[32pt] w-[40%] font-bold text-center text-green-600 mb-4">
        Your answer is successfully saved
      </div>
      <div className="text-center text-gray-500 text-lg mb-4">
        Remember: To get your certificate your passing percentage has to be at least 70%
      </div>
      <div className="font-bold text-center text-lg mb-6">
        Are you ready to see your score ?
      </div>
      <button
        onClick={handleNext}
        className="bg-[#00977D] text-white flex justify-center items-center gap-x-2  px-6 py-2 rounded-lg hover:opacity-90"
      >
        <div className="text-white">Final Score</div> 
        <Image className="" src={score} alt="score"/>
      </button>
    </div>
  );
}
