import Image from "next/image";
import TitleImg from "../../assets/images/TitleImg.svg";

export default function TitleComponent() {
  return (
    <div className="flex flex-col md:flex-row justify-around lg:pt-12 rounded-b-[15rem] z-20">
      <div className="flex flex-col pt-[1%] md:pt-[6%] lg:pt-[9%] items-start gap-[4%] pl-4 lg:gap-16">
        <h1 className="text-4xl lg:text-5xl font-bold text-white md:max-w-lg text-center md:text-start md:px-0 px-6 leading-[2.5rem] lg:leading-[4.5rem]">
          <span className="text-[#F6D1A0]">Find</span> The Best Online Courses & Learn
        </h1>
        <p className="text-white text-md  lg:px-0 px-4   hidden md:flex lg:text-lg font-thin max-w-md">
          KNOWLO is an interesting platform that will teach you in a more interactive way to improve your skills and guide you to success
        </p>
      </div>
      <div className="flex max-w-full md:max-w-[50%] mt-6 md:mt-0">
        <Image alt="Title Image" src={TitleImg} />
      </div>
    </div>
  );
}