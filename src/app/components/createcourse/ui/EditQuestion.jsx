import { useState, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import { Input, Button, Radio, RadioGroup, Badge, cn } from "@nextui-org/react";
import { Trash } from "lucide-react";

const EditQuestion = ({ setShowEditQuestion, questionId }) => {
  const [question, setQuestion] = useState("");
  const [questionImage, setQuestionImage] = useState(null);
  const [options, setOptions] = useState([{ id: 1, text: "", image: null }]);
  const [selectedOption, setSelectedOption] = useState(null);

  useEffect(() => {
    const existingQuestions =
      JSON.parse(localStorage.getItem("quizQuestions")) || [];
    const questionData = existingQuestions.find(
      (q) => q.question === questionId
    );

    if (questionData) {
      setQuestion(questionData.question);
      setQuestionImage(questionData.questionImage);
      setOptions(questionData.options);
      setSelectedOption(questionData.correctOption);
    }
  }, [questionId]);

  // Add new option
  const handleAddOption = () => {
    setOptions([...options, { id: options.length + 1, text: "", image: null }]);
  };

  // Remove specific option
  const handleRemoveOption = (id) => {
    setOptions(options.filter((option) => option.id !== id));
    if (selectedOption === id) setSelectedOption(null); // Deselect if removed
  };

  // Update option text
  const handleOptionChange = (id, text) => {
    setOptions(
      options.map((option) => (option.id === id ? { ...option, text } : option))
    );
  };

  // Handle image drop for options
  const handleImageDrop = (id, acceptedFiles) => {
    setOptions(
      options.map((option) =>
        option.id === id
          ? { ...option, image: URL.createObjectURL(acceptedFiles[0]) }
          : option
      )
    );
  };
  const handleQuestionImageDrop = (acceptedFiles) => {
    setQuestionImage(URL.createObjectURL(acceptedFiles[0]));
  };

  // Remove image for the question
  const handleRemoveQuestionImage = () => {
    setQuestionImage(null);
  };

  // Remove image for an option
  const handleRemoveOptionImage = (id) => {
    setOptions(
      options.map((option) =>
        option.id === id ? { ...option, image: null } : option
      )
    );
  };

  // Save the question
  const handleSave = () => {
    if (!question.trim() || options.length < 2 || !selectedOption) {
      alert(
        "Please fill in the question, add at least two options, and select a correct answer."
      );
      return;
    }

    const questionData = {
      id: questionId,
      question,
      questionImage,
      options,
      correctOption: selectedOption,
    };

    try {
      const existingQuestions =
        JSON.parse(localStorage.getItem("quizQuestions")) || [];
      const updatedQuestions = existingQuestions.map(
        (q) => (q.question === questionId ? questionData : q)
        //will be switched to question id
      );
      localStorage.setItem("quizQuestions", JSON.stringify(updatedQuestions));

      alert("Question saved successfully!");
      setShowEditQuestion(false);
    } catch (error) {
      console.error("Error saving question:", error);
      alert("Failed to save the question. Please try again.");
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg flex flex-col gap-6 w-full">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Edit Question</h1>
        <Button
          size="lg"
          className="text-[#00977D] bg-white"
          onPress={handleSave}
        >
          Save
        </Button>
      </div>
      <p>Course: Python Basics</p>
      <hr className="my-2" />

      {/* Question Input */}
      <div className="mb-6">
        <Input
          labelPlacement="outside"
          label="Question"
          size="lg"
          variant="bordered"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Type your question here"
        />
        <div className="mt-4 flex items-center space-x-4">
          <Dropzone
            id="question-image"
            onDrop={(id, acceptedFiles) =>
              handleQuestionImageDrop(acceptedFiles)
            }
          />
          {questionImage && (
            <div className="relative max-w-3xl">
              <Badge
                size="lg"
                color="danger"
                content="x"
                onClick={handleRemoveQuestionImage}
                className="cursor-pointer"
              >
                <img
                  src={questionImage}
                  alt="Question preview"
                  className="object-cover w-full object-center h-80 rounded-lg"
                />
              </Badge>
            </div>
          )}
        </div>
      </div>

      {/* Options Radio Group */}
      <RadioGroup
        label="Options"
        value={selectedOption}
        onValueChange={setSelectedOption}
      >
        {options.map((option) => (
          <div
            key={option.id}
            className="flex flex-row justify-between items-center mb-4 space-x-4"
          >
            <div className="flex flex-row items-center space-x-4 max-w-md flex-1">
              <Radio
                value={option.id}
                color="success"
                classNames={{
                  base: cn(
                    " tap-highlight-none tap-focus-visible:ring-2 tap-focus-visible:ring-offset-2 tap-focus-visible:ring-[#00977D] tap-focus-visible:ring-opacity-60"
                  ),
                }}
              ></Radio>
              <Input
                label={`Option ${option.id}`}
                value={option.text}
                onChange={(e) => handleOptionChange(option.id, e.target.value)}
                placeholder={`Enter option ${option.id}`}
                variant="underlined"
              />
            </div>
            <div className="flex flex-row items-center space-x-4">
              <Dropzone
                id={option.id}
                onDrop={(id, acceptedFiles) =>
                  handleImageDrop(id, acceptedFiles)
                }
              />
              {option.image && (
                <div className="relative w-16 h-16">
                  <Badge
                    size="md"
                    color="danger"
                    content="x"
                    onClick={() => handleRemoveOptionImage(option.id)}
                    className="cursor-pointer"
                  >
                    <img
                      src={option.image}
                      alt={`Option ${option.id} preview`}
                      className="object-center object-cover w-16 h-16 rounded-lg"
                    />
                  </Badge>
                </div>
              )}
              <Button
                size="md"
                isIconOnly
                className=" bg-white"
                onPress={() => handleRemoveOption(option.id)}
              >
                <Trash size={20} />
              </Button>
            </div>
          </div>
        ))}
      </RadioGroup>

      {/* Add Option Button */}
      <div className="flex">
        <Button
          auto
          onPress={handleAddOption}
          className="bg-[#00977D] text-white"
        >
          + Add Option
        </Button>
      </div>
    </div>
  );
};

const Dropzone = ({ id, onDrop }) => {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => onDrop(id, acceptedFiles),
    accept: "image/*",
  });

  return (
    <div
      {...getRootProps()}
      className="flex items-center justify-center w-16 h-16 p-2 border-2 border-dashed rounded-lg cursor-pointer hover:border-blue-500"
    >
      <input {...getInputProps()} />
      {isDragActive ? (
        <p className="text-xs text-blue-500">Drop here...</p>
      ) : (
        <p className="text-xs text-gray-500">Upload</p>
      )}
    </div>
  );
};

export default EditQuestion;
