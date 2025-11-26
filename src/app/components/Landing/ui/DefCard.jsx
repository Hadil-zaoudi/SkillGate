import { Button } from "@nextui-org/react";
import DefImage from "./../../../assets/images/DefImage.svg";
import { Card, CardBody } from "@nextui-org/react";
import Image from "next/image";
export default function DefCard({title ,content ,image}) {
  return (
    <div className=" relative flex flex-col justify-center rounded-2xl ">
      <Card className="flex relative  ">
        <CardBody className=" absolute top-[30%]  z-20 flex flex-col justify-center items-center gap-4">
          <h3 className="text-2xl font-bold text-white">{title}</h3>
          <Button
            size="lg"
            auto
            className={` ${title==="FOR STUDENTS"?" bg-[#23BDEEE5]/90 ":" bg-transparent border-white border"}  text-white  rounded-full h-14 px-7`}
          >
           {content}
          </Button>
        </CardBody>
        <Image
          alt="Card background"
          width={500}
          className="z-0   object-cover"
          src={image}
        />
      </Card>
    </div>
  );
}
