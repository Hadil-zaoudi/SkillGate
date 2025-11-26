"use client";
import { Button } from "@nextui-org/react";
import QuestionsQuiz from "./QuestionsQuiz";
import React, { useState } from "react";
import AddQuizQuestions from "./AddQuizQuestions";
import EditQuestion from "./EditQuestion";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";

export default function Quiz2({ value, setValue }) {
  const passStep = () => {
    if (value < 3) {
      setValue(value + 1);
    }
  };
  const backStep = () => {
    if (value > 0) {
      setValue(value - 1);
    }
  };

  const [showAddQuestion, setShowAddQuestion] = useState(false);
  const [showEditQuestion, setShowEditQuestion] = useState("");

  const handleAddQuestion = () => {
    setShowAddQuestion(true);
    setShowEditQuestion(false);
  };

  const handleEditQuestion = (id) => {
    setShowEditQuestion(id);
    setShowAddQuestion(false);
  };


  return (
    <div>
      {!showAddQuestion && !showEditQuestion ? (
        <div className="flex flex-row justify-between items-center py-3">
          <Button
            size="lg"
            className="text-[#6B6B6B] bg-white gap-1"
            onPress={backStep}
            startContent={<ArrowLeftIcon size={18} />}
          >
            Back
          </Button>
          <Button
            size="md"
            radius="sm"
            className="bg-[#00977D] text-white"
            onPress={handleAddQuestion}
          >
            + Add Question
          </Button>

          <Button
            size="lg"
            className="text-[#6B6B6B] bg-white gap-1"
            onPress={passStep}
            endContent={<ArrowRightIcon size={18} />}
          >
            Next
          </Button>
        </div>
      ) : showAddQuestion ? (
        <AddQuizQuestions setShowAddQuestion={setShowAddQuestion} />
      ) : (
        <EditQuestion
          setShowEditQuestion={setShowEditQuestion}
          questionId={showEditQuestion}
        />
      )}
      {!showAddQuestion && !showEditQuestion && (
        <QuestionsQuiz handleEditQuestion={handleEditQuestion} />
      )}
    </div>
  );
}
