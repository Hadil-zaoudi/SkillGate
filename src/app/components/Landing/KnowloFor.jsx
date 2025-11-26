import { Button } from "@nextui-org/react";
import ForCard from "./ui/ForCard";
import Instructor from "./../../assets/icons/Instructor.svg";
import Affiliate from "./../../assets/icons/Affiliate.svg";
import Learners from "./../../assets/icons/Learners.svg";


const cardvalue = [
  {
    title: "instructors",
    description:
      "Instructors are knowledgeable professionals, educators, or trainers passionate about sharing their expertise.",
    image: Instructor,
  },
  {
    title: "Learners",
    description:
      "Students are individuals or professionals seeking to expand their knowledge, upskill, or achieve certifications. .",
    image: Learners,
  },
  {
    title: "Affiliates",
    description:
      "Affiliates are marketers, influencers, or organizations that promote courses or the platform to earn commissions. They work as external partners to expand the platform’s reach and revenue",
    image: Affiliate,
  },
];

export default function KnowloFor() {
  return (
    <div className="flex flex-col lg:flex-row justify-evenly px-4 lg:px-12 py-20 gap-8 sm:gap-0 bg-[#F4FBF9]">
      <div className="flex flex-col gap-6 sm:gap-16 items-start sm:mb-8 lg:mb-0">
        <h1 className="  text-3xl sm:text-5xl font-semibold text-center lg:text-left">
          Who can <span className=" text-[#00977D]">use Knowlo</span>{" "}
        </h1>
        <p className="max-w-xl text-center  text-[#6D737A] sm:leading-8 lg:text-left">
          SaaS become a common delivery model for many business application,
          including office software, messaging software, payroll processing
          software, DBMS software, management software
        </p>
        <div className="flex justify-center  w-full mt-4   ">
          <Button
            className="sm:h-14  text-black rounded-[1.4rem]   bg-[#00977D33]/20 sm:text-2xl  sm:gap-40"
            size="lg"
            endContent={
              <span className="p-2 border-none text-2xl shadow-sm rounded-xl my-1 sm:flex hidden  text-black/25 group-active:text-black">
                Here
              </span>
            }
          >
            Tap here to affiliate
          </Button>
        </div>
      </div>
      <div className="flex flex-col gap-10">
        {cardvalue.map((value, index) => (
          <ForCard
            key={index}
            title={value.title}
            description={value.description}
            image={value.image}
          />
        ))}
      </div>
    </div>
  );
}
