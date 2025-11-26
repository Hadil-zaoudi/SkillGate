import { Button } from "@nextui-org/react";

export default function DoneQuiz({ onClose, setValue }) {
  return (
    <div className="flex flex-col gap-20 items-center p-32 justify-center">
      <div className="flex flex-col gap-4">
        <h1 className="text-4xl font-bold">Quiz Created Successfully </h1>
        <p className="max-w-md text-center text-gray-500 ">
          New Quiz was Added Succesfully to Your Coursew
        </p>
      </div>
      <Button
        size="lg"
        radius="none"
        className="bg-[#00977D]   text-white"
        onPress={() => {
          onClose();
          setValue(1);
        }}
      >
        Back to Course
      </Button>
    </div>
  );
}
