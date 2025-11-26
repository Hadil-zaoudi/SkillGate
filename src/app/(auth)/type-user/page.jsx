"use client";
import "./page.css";
import Image from "next/image";
import std from "../../assets/icons/student.svg";
import tchr from "../../assets/icons/tchr.svg";
import aff from "../../assets/icons/aff.svg";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TypeUser() {
  const [type, setType] = useState("");
  const router = useRouter();

  const handleType = (value) => {
    setType(value);
    router.push(`/register?userType=${value}`);
  };

  return (
    <div className="font-poppins flex justify-center items-center h-screen bg-slate-100">
      <div className="w-[45%] h-[90%] bg-white flex flex-col items-center space-y-4">
        <div className="mt-10 flex font-Bold text-[3vw]">
          Register in <div className="ml-[1vw] mr-[1vw] text-[#F48914]">Knowlo</div> as
        </div>
        <div className="w-[100%] h-[60%]">
          <div className="cadre1 flex w-[100%] h-[50%]">
            <div
              onClick={() => handleType("apprenant")}
              className="bg-white drop-shadow-lg w-[40%] hover:border-3 hover:border-[#00977D] hover:rounded-md rounded-md h-[100%] cadre cursor-pointer"
            >
              <div>
                <Image src={std} alt="Student" className="icon i1" />
              </div>
              <div className="text-[2.1vw] font-bold">Student</div>
            </div>
            <div
              onClick={() => handleType("formateur")}
              className="bg-white drop-shadow-lg w-[40%] hover:border-3 hover:border-[#00977D] hover:rounded-md rounded-md h-[100%] cadre cursor-pointer"
            >
              <div className="mt-[2.5vh]">
                <Image src={tchr} alt="Teacher" className="icon i1" />
              </div>
              <div className="text-[2.1vw] font-bold">Teacher</div>
            </div>
          </div>
          <div className="flex justify-center h-[50%]">
            <div
              onClick={() => handleType("affiliateur")}
              className="bg-white drop-shadow-lg mt-[3vh] w-[40%] hover:border-3 hover:border-[#00977D] rounded-md hover:rounded-md h-[100%] cadre cursor-pointer"
            >
              <div>
                <Image src={aff} alt="Affiliate" className="icon i1" />
              </div>
              <div className="mt-[1vh] text-[2.1vw] font-bold">Affiliate</div>
            </div>
          </div>
        </div>
        <div className="w-[100%] flex justify-center items-center flex-col">
          <div className="text-[#8a8a8a] mt-[3vh]">or</div>
          <Link
            href="/login"
            className="bg-[#00977D] mb-[3vh] rounded-md mt-[3vh] text-white w-[80%] h-[6vh] flex justify-center items-center"
          >
            <div>Log in</div>
          </Link>
        </div>
      </div>
    </div>
  );
}