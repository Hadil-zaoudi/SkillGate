import { Button, Divider, Input } from "@nextui-org/react";
import Image from "next/image";
import KnowloLogo from "./../../assets/icons/KnowloLogo.svg";

export default function Footer({ isAffiliate }) {
  return (
    <footer
      className={`${
        isAffiliate ? "bg-[#2F327D]" : "bg-[#252641]"
      } text-white flex flex-col items-center  pt-14 sm:pt-20 pb-7 gap-4 sm:gap-0 sm:space-y-10`}
    >
      <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-7 mb-[3%]">
        <div
          className={`flex items-center gap-2  ${
            isAffiliate ? "text-white " : "text-[#00CBB8]"
          } `}
        >
          <Image src={KnowloLogo} alt="logo" width={30} height={30} />
          <h2 className="text-2xl  font-bold">
            KNOWLO {isAffiliate && <span className="  font-normal">affiliate</span>}
          </h2>
        </div>
        <Divider
          orientation="vertical"
          className="hidden md:block bg-[#626381] h-14"
        />
        <h4 className="text-center md:text-left  max-w-sm md:max-w-[10rem]">
          Virtual Class to study
        </h4>
      </div>
      <div className="flex flex-col items-center space-y-3  ">
        <h5 className="text-[#B2B3CF] text-lg">
          Subscribe to get our Newsletter
        </h5>
        <div className="flex flex-col md:flex-row items-center gap-2 w-full max-w-md">
          <Input
            placeholder="Your Email"
            size="lg"
            variant="bordered"
            radius="full"
            aria-label="Email input"
            className="w-full md:w-auto"
            classNames={{
              input: "placeholder:text-[#83839A]",
              inputWrapper:
                "pr-1 hover:border-[#83839A] border-[#83839A] group-data-[focus=true]:border-[#83839A]",
              innerWrapper: "px-0",
              trigger: "px-0",
            }}
          />
          <Button
            radius="full"
            size="lg"
            className={`${isAffiliate ? " text-[#2F327D] bg-white":"text-white bg-[#49BBBD]"} min-w-32 shadow-sm `}
          >
            Subscribe
          </Button>
        </div>
      </div>
      <div className="flex flex-col items-center space-y-6">
        <div className="flex flex-wrap justify-center items-center  px-2 space-x-4 md:space-x-8 text-md text-[#B2B3CF]">
          <p>Contact</p>
          <Divider
            orientation="vertical"
            className="hidden md:block bg-[#626381] h-4"
          />
          <p>About Us</p>
          <Divider
            orientation="vertical"
            className="hidden md:block bg-[#626381] h-4"
          />
          <p>Our Courses</p>
          <Divider
            orientation="vertical"
            className="hidden md:block bg-[#626381] h-4"
          />
          <p>Affiliate Program</p>
          <Divider
            orientation="vertical"
            className="hidden md:block bg-[#626381] h-4"
          />
          <p>For Teachers</p>
        </div>
        <p className="text-[#B2B3CF] text-lg">© 2024 Class Technologies DZ</p>
      </div>
    </footer>
  );
}
