"use client";

import { Button } from "@nextui-org/react";
import { ArrowLeftIcon } from "lucide-react";
import SliderQuiz from "./SliderQuiz";
import axios from "axios"; // Import Axios

export default function Quiz3({ value, setValue }) {
  const backStep = () => {
    if (value > 0) {
      setValue(value - 1);
    }
  };

  // Retrieve data from localStorage
  const basicInformation = localStorage.getItem("basicInformation")
    ? JSON.parse(localStorage.getItem("basicInformation"))
    : null;
  const quizData = localStorage.getItem("quizData")
    ? JSON.parse(localStorage.getItem("quizData"))
    : null;
  const quizQuestions = localStorage.getItem("quizQuestions")
    ? JSON.parse(localStorage.getItem("quizQuestions"))
    : null;

  const title = basicInformation ? basicInformation.title : null;
  const nbrQuestions = quizQuestions ? quizQuestions.length : null;
  const percentage = quizData ? quizData.savedPercentage : null;

  const handleSubmit = async () => {
    try {
      // Construct the request body
      const requestBody = {
        course_id: 1, // Replace with the actual course ID if available
        title: title,
        description: quizData.savedDescription,
        passing_percentage: percentage,
        questions: quizQuestions.map((question) => ({
          question_text: question.question,
          responses: question.options.map((option) => ({
            response_text: option.text,
            est_correcte: option.id === question.correctOption,
          })),
        })),
      };

      // Make the Axios POST request
      const response = await axios.post(
        "http://localhost:3000/courses/quizzes",
        requestBody
      );

      // Handle the response
      if (response.status === 201) {
        console.log("Quiz created successfully:", response.data);
        setValue(4); // Move to the next step
      } else {
        console.error("Failed to create quiz:", response.data);
      }
    } catch (error) {
      console.error("Error submitting quiz:", error);
    }
  };

  return (
    <div className="flex justify-center">
      <div className="flex flex-col gap-10 border-2 p-5 min-w-[70%]">
        <h2 className="text-2xl font-bold">Preview</h2>
        <div className="px-4 flex flex-col gap-4 z">
          <p className="text-2xl">
            Course: <span className="font-bold capitalize">{title}</span>
          </p>
          <p className="text-2xl">
            Number of Questions:{" "}
            <span className="font-bold">{nbrQuestions}</span>
          </p>
          <SliderQuiz value={percentage || 50} />
          <div className="flex justify-center items-center">
            <p className="text-center text-xl max-w-xs">
              <span className="font-bold">{nbrQuestions}</span> Questions will be
              uploaded to “
              <span className="font-bold capitalize">{title}</span>”
            </p>
          </div>
        </div>
        <div className="flex flex-row justify-between items-center px-6 mt-14">
          <Button
            size="lg"
            className="text-[#6B6B6B] bg-white gap-1"
            onPress={backStep}
            startContent={<ArrowLeftIcon size={18} />}
          >
            Back
          </Button>
          <Button
            onPress={handleSubmit} // Call handleSubmit on button press
            size="lg"
            className="text-[#00977D] bg-[#00977D]/30"
          >
            Confirm
          </Button>
        </div>
      </div>
    </div>
  );
}