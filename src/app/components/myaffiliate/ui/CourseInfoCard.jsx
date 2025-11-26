"use client";
import alarm from "@/app/assets/icons/Alarm.svg";
import notebook from "@/app/assets/icons/Notebook.svg";
import utili from "@/app/assets/icons/utili.svg";
import clock from "@/app/assets/icons/Clock (1).svg";
import chart from "@/app/assets/icons/bar-chart.svg";
import Trophy from "@/app/assets/icons/TrophyAff.svg";
import Monitor from "@/app/assets/icons/TV.svg";
import facebook from "@/app/assets/icons/facebook.svg";
import twitter from "@/app/assets/icons/twitter 1.svg";
import Envelope from "@/app/assets/icons/Envelope.svg";
import whatsapp from "@/app/assets/icons/whatsapp.svg";
import Stack from "@/app/assets/icons/StackAff.svg";
import copy from "@/app/assets/icons/copy.svg";
import Clock2 from "@/app/assets/icons/Clock (3).svg";
import note from "@/app/assets/icons/NotebookAff.svg";
import Image from "next/image";
import Link from "next/link";
export default function CourseInfoCard() {

  return (
    <div className="w-[100%]  flex flex-col items-center">
     <div className="flex flex-col gap-y-4 w-full border-1 p-6">
      <div className="flex w-full justify-between ">
        <div>
          <div className="flex">
            <div className="text-2xl font-bold">$10.00</div>
            <div className="ml-2 text-gray-400 line-through mt-1">$25.00</div>
          </div>
          
        </div>

        <button className=" w-[20%] max-h-[2rem] bg-[#C4E7E1] ">
          <div className="text-[#00977D] text-[10pt]">56% OFF</div>
        </button>
        </div>
        <div className="w-full text-center flex justify-center items-center text-[10pt] text-[#2F327D] ">
            <div className="w-[60%] py-1 bg-[#2F327D80]">10% COMMISSION PER SEL</div>

        </div>



      </div>
      

      <div className="flex flex-col p-3 gap-y-4 w-full border-1">
        <div className="flex justify-between ">
          <div className="flex justify-center items-center">
            <div className="w-5">
              <Image src={clock} alt="clock" />
            </div>
            <div className="text-[10pt] ml-2"> Course Duration</div>
          </div>
          <div className="text-[10pt] text-gray-500">
            <p>27 hours</p>
          </div>
        </div>

        <div className="flex justify-between">
          <div className="flex justify-center items-center">
            <div className="w-5">
              <Image src={chart} alt="chart" />
            </div>
            <div className="text-[10pt] ml-2"> Course Level</div>
          </div>
          <div className="text-[10pt] text-gray-500">
            <p>Beginner</p>
          </div>
        </div>

        <div className="flex justify-between">
          <div className="flex justify-center items-center">
            <div className="w-5">
              <Image src={utili} alt="utili" />
            </div>
            <div className="text-[10pt] ml-2"> Students Enrolled</div>
          </div>
          <div className="text-[10pt] text-gray-500">
            <p>10.000</p>
          </div>
        </div>

        <div className="flex justify-between">
          <div className="flex justify-center items-center">
            <div className="w-5">
              <Image src={notebook} alt="notebook" />
            </div>
            <div className="text-[10pt] ml-2"> Language</div>
          </div>
          <div className="text-[10pt] text-gray-500">
            <p>English</p>
          </div>
        </div>
      </div>

      <div className="w-full border-1 pl-2 pb-5">
        <div className="p-3 text-[10pt]">This course includes</div>

        <div className="flex flex-col ml-3 gap-y-2">
          <div className="flex ">
            <div className="w-5">
              <Image src={Clock2} alt="Clock2" />
            </div>
            <div className="text-[10pt] ml-2 text-gray-500">
              {" "}
              LifeTime access
            </div>
          </div>
          <div className="flex ">
            <div className="w-5">
              <Image src={note} alt="note" />
            </div>
            <div className="text-[10pt] ml-2 text-gray-500">
              {" "}
              Free exercices file & downloadable resources
            </div>
          </div>
          <div className="flex ">
            <div className="w-5">
              <Image src={Trophy} alt="Trophy" />
            </div>
            <div className="text-[10pt] ml-2 text-gray-500">
              {" "}
              Shareable certificate pf completion
            </div>
          </div>
          <div className="flex ">
            <div className="w-5">
              <Image src={Monitor} alt="Monitor" />
            </div>
            <div className="text-[10pt] ml-2 text-gray-500">
              {" "}
              Access on mobile, tablet and TV
            </div>
          </div>
          <div className="flex ">
            <div className="w-5">
              <Image src={Stack} alt="Stack" />
            </div>
            <div className="text-[10pt] ml-2 text-gray-500">
              {" "}
              100% online course
            </div>
          </div>
        </div>
      </div>

      <div className="w-full border-1 pl-2 pb-5">
        <div className="p-3 text-[10pt]">Affiliate Link :</div>
        <div className="w-full flex justify-center items-center">
          <div className="flex gap-x-2 ml-3">
            <button className="flex bg-gray-100 pt-2 pb-2 pr-3 pl-3">
              <div className="w-5">
                <Image src={copy} alt="copy" />
              </div>
              <div className="text-[10pt] ml-1 text-gray-600">Copy link</div>
            </button>
            <button className="flex bg-gray-100 pt-2 pb-2 pr-3 pl-3">
              <div className="w-4 flex justify-center items-center">
                {" "}
                <Image src={facebook} alt="facebook" />
              </div>
            </button>
            <button className="flex bg-gray-100 pt-2 pb-2 pr-3 pl-3">
              <div className="w-4 flex justify-center items-center">
                {" "}
                <Image src={twitter} alt="twitter" />
              </div>
            </button>
            <button className="flex bg-gray-100 pt-2 pb-2 pr-3 pl-3">
              <div className="w-4 flex justify-center items-center">
                {" "}
                <Image src={Envelope} alt="Envelope" />
              </div>
            </button>
            <button className="flex bg-gray-100 pt-2 pb-2 pr-3 pl-3">
              <div className="w-4 flex justify-center items-center">
                {" "}
                <Image src={whatsapp} alt="whatsapp" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
