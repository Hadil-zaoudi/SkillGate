
import { Button, Input } from "@nextui-org/react";
import Image from "next/image";
import Search from "./../../../assets/icons/Search.svg";


export default function BandInput() {
  return (
    <div className="flex justify-center items-center w-full ">
      <Input
        placeholder="Search anything"
        size="lg"
        variant="faded"
        radius="sm"
        aria-label="Search band"
        className="w-full max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl xl:w-[56rem]"
        classNames={{
          input: "placeholder:text-[#08080899]",
          inputWrapper: "pl-3 pr-6 h-16",
          innerWrapper: "gap-6",
          trigger: "",
          mainWrapper: "",
        }}
        startContent={
          <div className="flex items-center">
            <Button
              radius="sm"
              className="text-white bg-[#00977D] px-6"
              size="md"
            >
              Categories
            </Button>
          </div>
        }
        endContent={
          <Image
            alt="Search Icon"
            src={Search}
            width={22}
            className=""
          />
        }
      />
    </div>
  );
}