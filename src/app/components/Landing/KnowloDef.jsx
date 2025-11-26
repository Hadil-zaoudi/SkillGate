import DefCard from "./ui/DefCard";
import DefImage from "./../../assets/images/DefImage.svg";
import DefImage2 from "./../../assets/images/DefImage2.svg";


export default function KnowloDef() {
  return (
    <div className=" flex flex-col gap-12  px-4">
      <div className="text-center flex flex-col items-center gap-4 ">
        <h1 className=" text-3xl sm:text-5xl font-semibold text-[#2F327D] ">
          What is <span className=" text-[#00CBB8]">KNOWLO?</span>
        </h1>
        <p className="text-[#696984] leading-7  max-w-2xl">
          Knowlo is a platform that allows educators to create online classes
          whereby they can store the course materials online; manage
          assignments, quizzes and exams; monitor due dates; grade results and
          provide students with feedback all in one place.
        </p>
      </div>
      <div className=" flex flex-row justify-center gap-12 flex-wrap">
        <DefCard title="FOR INSTRUCTORS"  content="Start a Class Today" image={DefImage} />
        <DefCard  title="FOR STUDENTS" content="Start Learning Now"  image={DefImage2} />
      </div>
    </div>
  );
}