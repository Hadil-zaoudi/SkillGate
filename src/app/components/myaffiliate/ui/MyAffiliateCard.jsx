import { Button } from "@nextui-org/react";
import Image from "next/image";
import CourseImg from "./../../../assets/images/CourseImg.svg";

import Link from "next/link";
import ModalGenerateLink from "./ModalGenerateLink";
export default function MyAffiliateCard({ course }) {
  const { titre, sous_titre, thumbnail, affiliate_percentage, id } = course;
  return (
    <div
      key={id}
      className=" flex flex-col  shadow-lg  rounded-xl w-full   h-full     hover:border-1 hover:border-[#EBA300]"
    >
      <div className=" relative mb-3 ">
        <Image
          alt="Card background"
          height={250}
          width={500}
          className="z-0  object-cover  w-full  max-h-60   rounded-t-xl   "
          src={thumbnail || CourseImg}
        />
      </div>

      <div className="flex flex-col pb-5  h-full justify-between px-6 gap-6">
        <div className=" space-y-2">
          <h2 className=" text-2xl font-bold">{titre}</h2>
          <p className="text-[#777795] text-sm  line-clamp-1  font-medium">
            {sous_titre}
          </p>
        </div>

        <div className="flex flex-row  justify-center gap-[8%] items-center">
          <ModalGenerateLink />
          <Link
            className=" px-12 rounded-md  text-center py-3 text-[#2F327D] bg-[#E4E4E4] cursor-pointer transition duration-300 ease-in-out transform hover:scale-105 active:scale-95"
            size="md"
            href={`/myaffiliate/assets`}
          >
            Assets
          </Link>
        </div>
      </div>
    </div>
  );
}
