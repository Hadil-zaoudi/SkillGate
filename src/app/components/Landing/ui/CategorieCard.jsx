import Image from "next/image";
import { Button } from "@nextui-org/react";
import ArrowImg from "../../../assets/icons/Arrow.svg";
import Arrow from "./Arrow";
import { PenTool } from "lucide-react";

export default function CategorieCard(props) {
  return (
    <div className="bg-white text-xl shadow-md font-semibold rounded-lg h-[4.5rem] hover:border-1 border-[#F48914]  flex justify-around items-center group">
      {props.image}
      <p className="text-md  font-normal   flex-1 w-max">
        {props.name || "Category Name"}
      </p>

      <Button
        aria-label="Arrow button"
        isIconOnly
        radius="sm"
        size="lg"
        className="bg-white mx-4 group-hover:bg-[#F48914] shadow-md group-hover:text-white text-[#F48914]"
      >
        <Arrow className="" />
      </Button>
    </div>
  );
}
