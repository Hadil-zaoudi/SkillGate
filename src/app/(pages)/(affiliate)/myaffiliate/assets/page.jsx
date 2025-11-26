"use client";
import VideoCourse from "@/app/components/myaffiliate/VideoCourse";
import CourseInfoCard from "@/app/components/myaffiliate/ui/CourseInfoCard";
import download from "@/app/assets/icons/down.svg";
import Image from "next/image";

export default function Assets() {
  return (
    <div className="w-full p-4 flex flex-col gap-y-4">
      <div className="w-full flex">
        <div className="w-[70%]">
          <VideoCourse />
        </div>
        <div className="w-[30%]">
          <CourseInfoCard />
        </div>
      </div>
      <button className="px-4 py-1 w-[10%] border-b-2 ml-4 border-orange-600 bg-transparent">
      <div>
            Images
      </div>
      </button>

      <div className="p-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="relative bg-gray-100 h-32 flex items-center justify-center rounded shadow">
            <button className="absolute top-2 right-2 flex items-center justify-center">
              <Image src={download} alt="Download Thumbnail 1" width={24} height={24} />
            </button>
            <span className="text-[18pt] font-semibold">Thumbnail 1</span>
          </div>

          <div className="relative bg-gray-100 h-32 flex items-center justify-center rounded shadow">
            <button className="absolute top-2 right-2 flex items-center justify-center">
              <Image src={download} alt="Download Thumbnail 2" width={24} height={24} />
            </button>
            <span className="text-[18pt] font-semibold">Thumbnail 2</span>
          </div>

          <div className="relative bg-gray-100 h-32 flex items-center justify-center rounded shadow col-span-2">
            <button className="absolute top-2 right-2 flex items-center justify-center">
              <Image src={download} alt="Download Banner" width={24} height={24} />
            </button>
            <span className="text-[18pt] font-semibold">Banner</span>
          </div>

          <div className="relative bg-gray-100 h-32 flex items-center justify-center rounded shadow">
            <button className="absolute top-2 right-2 flex items-center justify-center">
              <Image src={download} alt="Download Ad Promotion 10%" width={24} height={24} />
            </button>
            <span className="text-[18pt] font-semibold">Ad Promotion 10%</span>
          </div>

          <div className="relative bg-gray-100 h-32 flex items-center justify-center rounded shadow">
            <button className="absolute top-2 right-2 flex items-center justify-center">
              <Image src={download} alt="Download Ad Promotion 10% V2" width={24} height={24} />
            </button>
            <span className="text-[18pt] font-semibold">Ad Promotion 10% V2</span>
          </div>
        </div>
      </div>
      <button className="px-4 py-1 w-[10%] border-b-2 ml-4 border-orange-600 bg-transparent">
      <div>
            Videos
      </div>
      </button>

      <div className="p-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="relative bg-gray-100 h-32 flex items-center justify-center rounded shadow">
            <button className="absolute top-2 right-2 flex items-center justify-center">
              <Image src={download} alt="Download Thumbnail 1" width={24} height={24} />
            </button>
            <span className="text-[18pt] font-semibold">Video 1</span>
          </div>

          <div className="relative bg-gray-100 h-32 flex items-center justify-center rounded shadow">
            <button className="absolute top-2 right-2 flex items-center justify-center">
              <Image src={download} alt="Download Thumbnail 2" width={24} height={24} />
            </button>
            <span className="text-[18pt] font-semibold">Video 2</span>
          </div>

        </div>
      </div>
    </div>
  );
}
