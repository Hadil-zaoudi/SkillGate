import { Button, RadioGroup } from "@nextui-org/react";
import Image from "next/image";
import CustomRadio from "./CustomRadio";
import { Pencil, Trash } from "lucide-react";

export default function QuizContainerQustion({
  index,
  question,
  options,
  correctOption,
  questionImage,
  handleEditQuestion,
  handleDeleteQuestion
}) {
  return (
    <tr className="border-b">
      <td className="p-2 border-r flex flex-col gap-3 min-w-[35rem]">
        <p>{`Q${index}. `}</p>
        <h4>{question || "its ther eal ata af"}</h4>
        {questionImage && (
          <img
            src={questionImage}
            alt={`Question ${index} preview`}
            className="object-center object-cover w-16 h-16 rounded-lg"
          />
        )}
        <div className="flex flex-col">
          <RadioGroup defaultValue={correctOption} isDisabled>
            {options.map((option, i) => (
              <div className="flex flex-row gap-3" key={i}>
                <CustomRadio value={option.id} key={option.id}>
                  {option.text}
                </CustomRadio>
                {option.image && (
                  <img
                    src={option.image}
                    alt={option.text}
                    className="object-center object-cover w-12 h-12 rounded-lg"
                  />
                )}
              </div>
            ))}
          </RadioGroup>
        </div>
      </td>
      <td className="">
        <div className="flex flex-row justify-center item-center gap-3">
          <Button isIconOnly size="md" className="text-black bg-white" onPress={() => handleEditQuestion(question)}>
            <Pencil size={22} strokeWidth="2px" />
          </Button>
          <Button size="md" isIconOnly className="bg-white text-black" onPress={() => handleDeleteQuestion(question)}>
            <Trash size={22} />
          </Button>
        </div>
      </td>
    </tr>
  );
}
