"use client";
import React, { useEffect, useState } from "react";
import QuizContainerQuestion from "./QuizContainerQustion";

export default function QuestionsQuiz({handleEditQuestion}) {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    try {
      // Retrieve quiz questions from local storage
      const storedQuestions = JSON.parse(localStorage.getItem("quizQuestions")) || [];  
      setQuestions(storedQuestions);
    } catch (error) {
      console.error("Error retrieving quiz questions:", error);
      setQuestions([]); // Fallback in case of an error
    }
  }, []);
  const handleDeleteQuestion = (index) => {
    const updatedQuestions = questions.filter((question, i) => question.question !== index);
    setQuestions(updatedQuestions);
    localStorage.setItem("quizQuestions", JSON.stringify(updatedQuestions));
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border border-collapse">
        <thead className="bg-gray-100">
          <tr>
            <th className="text-left p-2 border border-gray-300">Questions</th>
            <th className="text-left p-2 border border-gray-300">Actions</th>
          </tr>
        </thead>
        <tbody>
          {questions.length > 0 ? (
            questions.map((question, index) => (
              <QuizContainerQuestion
                key={index}
                index={index + 1}
                question={question.question}
                questionImage={question.questionImage}
                options={question.options}
                correctOption={question.correctOption}
                handleEditQuestion={handleEditQuestion}
                handleDeleteQuestion={handleDeleteQuestion}
              />
            ))
          ) : (
            <tr>
              <td colSpan="2" className="text-center p-4 text-gray-500">
                No questions available. Please add some questions!
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}