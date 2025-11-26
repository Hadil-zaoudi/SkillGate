import { Button } from "@nextui-org/react";
import Image from "next/image";
import Testimonials from "./../../assets/images/Testimonials.svg";
export default function SayAbout() {
  return (
    <div className="flex flex-col lg:flex-row gap-12 justify-evenly py-12 flex-wrap-reverse px-3 sm:pl-[10%]   ">
      <div className="flex flex-col gap-8 pl-4 sm:pl-0">
        <div className="flex items-center sm:gap-4 gap-1">
          <hr className="bg-[#525596] w-8 sm:w-14 h-[0.13rem]" />
          <h4 className="text-[#525596] sm:text-xl font-light">TESTIMONIAL</h4>
        </div>
        <h1 className="text-3xl sm:text-5xl text-[#2F327D]">What They Say?</h1>
        <div className="max-w-xs sm:max-w-md text-sm gap-4 text-[#696984] sm:text-xl sm:leading-9 flex flex-col">
          <p>
            KNOWLO has got more than 100k positive ratings from our users around
            the world.
          </p>
          <p>
            Some of the students and teachers were greatly helped by the
            Skilline.
          </p>
          <p>Are you too? Please give your assessment</p>
        </div>
        <Button
          className="text-[#49BBBD]  sm:text-xl py-7 gap-8 w-fit pr-0 border-1 border-[#49BBBD] rounded-r-full bg-white"
          size="lg"
          radius="full"
          endContent={
            <div className="py-3 px-4 border-r-0 text-2xl text-[#49BBBD] border-[0.75px] border-[#49BBBD] rounded-full">
              &rarr;
            </div>
          }
        >
          Write your assessment
        </Button>
      </div>
      <div className="flex justify-center">
        <Image src={Testimonials} alt="Quote" width={700}    />
      </div>
    </div>
  );
}