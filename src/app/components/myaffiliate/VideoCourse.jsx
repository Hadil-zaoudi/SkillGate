"use client";
import Rating from "@mui/material/Rating";
import { useState } from "react";
import Image from "next/image";
import profile from "@/app/assets/images/avata.png";
import Video from "next-video";
import video from "@/../videos/get-started.mp4";
export default function VideoCourse(){
    const [ratingValue, setRatingValue] = useState(4);

    return(
        <div className="flex flex-col gap-y-2 justify-center items-center">
             <div className="bg-[#FFFAF5] w-full rounded-lg flex flex-col pl-14 gap-y-4 ">
          <div className="pt-6 text-[14pt] font-bold">
            <p>ASSETS</p>
          </div>
          <div className="text-[14pt] font-bold">
            <p>UI/UX Design Course</p>
          </div>
          <div className="w-[70%] text-[10pt] text-gray-500">
            <p>
              take your design career to the next level with this comprehensive
              UI/UX Design course and join thousands of successful graduates
              worldwide!
            </p>
          </div>
          <div className="flex">
            <div className="text-[#EBA300] text-[10pt] mr-1">{ratingValue}</div>
            <div>
              <Rating
                value={ratingValue}
                readOnly
                size="small"
                defaultValue={2}
              />
            </div>
            <div className="text-[10pt] text-gray-600  ml-1">(8.900)</div>
          </div>
          <div className="flex gap-x-3 mb-6">
            <div className="w-6 flex justify-center items-center">
              <Image src={profile} alt="profile" />
            </div>
            <div>
              <div className="text-[8pt] text-gray-500">Created by :</div>
              <div className="text-[8pt]">Ahmed Ahmed</div>
            </div>
          </div>
        </div>
         <div className="w-[85%] ">
             <Video height={400} src={video} alt="video"  />
             </div>
        
    </div>
    )
}