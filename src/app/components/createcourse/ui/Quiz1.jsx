import { Button } from "@nextui-org/react";
import AutoCompleteQuiz from "./AutoCompleteQuiz";
import QuizSpecification from "./QuizSpecification";

export default function Quiz1({ value, setValue }) {
  const handleButtonClick = () => {
    if (value < 3) {
      setValue(value + 1);
    }
  };

  return (
    <div/*  className="grid grid-cols-2  pb-20 gap-4" */>
   {/*    <AutoCompleteQuiz /> */}
      <div className="flex flex-col justify-center   gap-8 ">
        <QuizSpecification />
        <Button
          size="lg"
          onPress={handleButtonClick}
          className="text-[#00977D]  px-[20%] bg-white mt-4"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
