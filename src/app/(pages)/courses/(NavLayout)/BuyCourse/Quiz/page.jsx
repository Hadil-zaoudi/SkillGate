"use client"
import { useState } from "react";
import { Progress } from "@nextui-org/react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import submit from "@/app/assets/icons/submit.svg"
import "./quiz.css"

export default function Quiz() {
  const questions = [
    {
      id: 1,
      question: "What is Python?",
      options: ["A programming language", "A type of snake", "A software company"],
    }
]

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const router = useRouter()
  const handleSubmit = (currentQuestion) => {
    if(currentQuestion !== questions.length)
    {
    router.push("/courses/BuyCourse/Quiz/NextQuestion")
    }
    else{
     router.push("/courses/BuyCourse/Quiz/FinalSubmit")
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center">
    <div className="flex flex-col gap-y-5 p-6 box-shadow justify-center bg-gray-100 rounded-lg items-center w-[80%]">
      <div className="  text-2xl font-bold">Welcome in Python Basic Quizzes</div>

      <div className="text-center w-4/5 text-gray-500 mb-5">
        Welcome to the Python Basic Quizzes! Test your Python knowledge with these short questions.
      </div>

      <div className="flex w-4/5 justify-between items-center mb-3">
        <span>{currentQuestion + 1}/{questions.length}</span>
        <Progress 
          value={((currentQuestion + 1) / questions.length) * 100}
          size="sm"
          color="success"
          className="w-full mx-2"
        />
      </div>

      <div className="text-center font-bold text-lg mb-4">
        {questions[currentQuestion].question}
      </div>

      <div className="w-4/5 flex flex-col space-y-3">
        {questions[currentQuestion].options.map((option, index) => (
          <button
            key={index}
            className="bg-gray-200 rounded-lg focus:bg-[#9eded3] p-4 text-left cursor-pointer hover:bg-gray-300"
          >
            {String.fromCharCode(65 + index)}. {option}
          </button>
        ))}
      </div>

      <div className="flex justify-end w-4/5 mt-5">
        <button
          onClick={()=>handleSubmit(currentQuestion+1)}
          className="bg-[#00977D] flex justify-center items-center gap-x-2 px-6 py-2 rounded-lg hover:opacity-90"
        >
         <div className="text-white">Submit</div> 
         <Image src={submit} alt="submit"/>
        </button>
      </div>
      </div>
    </div>
  );
}


