"use client";

import React, { useState, useEffect } from "react";
import {
  Button,
  Dropdown,
  DropdownTrigger,
  useDisclosure,
} from "@nextui-org/react";
import Quiz from "../Quiz";
import { AttachFileButton } from "./AttachFileButton";
import DropMenuCourseContent from "./DropMenuCourseContent";
import DropMenuModelCourseContent from "./DropMenuModelCourseContent";
import EditLectureModal from "./EditLectureModal";
import AddLectureComponent from "./AddLecture";
import AttachVideoButton from "./AttachVideoButton";
import { ChevronDown, Trash2 } from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "@/app/axiosHook/Axios";

// Validation schema for the form
const curriculumSchema = Yup.object().shape({
  /*  lectures: Yup.array()
    .of(
      Yup.object().shape({
        title: Yup.string().required("Lecture title is required"),
        duration: Yup.number().required("Duration is required").positive("Duration must be positive"),
        position_in_course: Yup.number().required("Position is required").positive("Position must be positive"),
        viewed: Yup.boolean().required("Viewed status is required"),
      })
    )
    .min(1, "At least one lecture is required"),
  exercices: Yup.array().nullable(),
  ressources: Yup.array().nullable(), */
});

export default function CourseContent({ isSaved, setIsSaved }) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [modalContent, setModalContent] = useState("");
  const [exercices, setExercices] = useState([]);
  const [ressources, setRessources] = useState([]);
  const [courseId, setCourseId] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const basicInformation = localStorage.getItem("basicInformation");
      const id = basicInformation ? JSON.parse(basicInformation).id : null;

      if (!id) {
        alert(
          "Course ID not found. Please complete the basic information first."
        );
      } else {
        setCourseId(id);
      }
    }
  }, []);

  useEffect(() => {
    if (isSaved) {
      formik.handleSubmit();
      setIsSaved(false);
    }
  }, [isSaved]);

  // Formik setup
  const formik = useFormik({
    initialValues: {
      lectures: [
        {
          cours_id: 1,
          title: "Lecture 1",
          duration: 60,
          position_in_course: 1,
          viewed: false,
        },
        {
          cours_id: 1,
          title: "Lecture 2",
          duration: 45,
          position_in_course: 2,
          viewed: false,
        },
      ],
      exercices: [],
      ressources: [],
    },
    validationSchema: curriculumSchema,
    onSubmit: async (values) => {
      try {
        const formData = new FormData();

        // Append lectures as a JSON string
        formData.append("lectures", JSON.stringify(values.lectures));

        // Append exercices files
        values.exercices.forEach((file) => {
          formData.append("exercices", file);
        });

        // Append ressources files
        values.ressources.forEach((file) => {
          formData.append("ressources", file);
        });

        // Make API request
        const response = await axios.post(
          `/courses/${courseId}/create-curriculum`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
            withCredentials: true,
          }
        );

        alert("Curriculum created successfully!");
        console.log("Response:", response.data);
      } catch (error) {
        alert("Failed to create curriculum.");
        console.error("Error:", error.response?.data || error.message);
      }
    },
  });

  // Handle adding a new lecture
  const handleAddLecture = (newLectureName) => {
    if (newLectureName.trim()) {
      const newLecture = {
        title: newLectureName.trim(),
        duration: 0, // Default duration
        position_in_course: formik.values.lectures.length + 1, // Auto-increment position
        viewed: false, // Default viewed status
        video: null, // Default video
      };
      formik.setFieldValue("lectures", [...formik.values.lectures, newLecture]);
    }
  };

  // Handle editing a lecture
  const handleEditLecture = (index, updatedName) => {
    const updatedLectures = [...formik.values.lectures];
    updatedLectures[index].title = updatedName;
    formik.setFieldValue("lectures", updatedLectures);
  };

  // Handle deleting a lecture
  const handleDeleteLecture = (index) => {
    const updatedLectures = formik.values.lectures.filter(
      (_, i) => i !== index
    );
    formik.setFieldValue("lectures", updatedLectures);
  };

  // Handle file upload for exercises
  const handleExercicesUpload = (files) => {
    formik.setFieldValue("exercices", files);
  };

  // Handle file upload for resources
  const handleRessourcesUpload = (files) => {
    formik.setFieldValue("ressources", files);
  };

  // Handle video upload for lectures
  const handleVideoUpload = (index, file) => {
    const updatedLectures = [...formik.values.lectures];
    updatedLectures[index].video = file;
    formik.setFieldValue("lectures", updatedLectures);
  };

  return (
    <div className="p-6">
      <h2 className="text-lg p-4 font-semibold text-center mb-4 bg-[#F5FDF9]">
        {typeof window !== "undefined" &&
        localStorage?.getItem("basicInformation")
          ? JSON.parse(localStorage.getItem("basicInformation")).title
          : "Course Title"}
      </h2>

      <AddLectureComponent onAddLecture={handleAddLecture} />

      <form
        onSubmit={formik.handleSubmit}
        className="rounded-sm space-y-4 bg-gray-100 p-4"
      >
        {[...formik.values.lectures, "Exercises", "Resources", "Quizzes"].map(
          (item, index) => (
            <div
              key={index}
              className="flex items-center justify-between bg-white px-4 py-3"
            >
              <div className="flex items-center gap-2">
                <span className="text-gray-500">☰</span>
                <span className="text-gray-800 font-medium">
                  {typeof item === "string" ? item : item.title}
                </span>
              </div>

              <div className="flex items-center gap-4">
                {item === "Quizzes" ? (
                  <Quiz />
                ) : item === "Resources" ? (
                  <AttachFileButton
                    title="Attach Document"
                    description="Upload your documents here."
                    supportedFormats=".pdf, .docx, .txt"
                    onFileUpload={handleRessourcesUpload}
                    className="text-[#00977D] bg-[#E8FAF5]"
                  />
                ) : item === "Exercises" ? (
                  <AttachFileButton
                    title="Attach Document"
                    description="Upload your documents here."
                    supportedFormats=".pdf, .docx, .txt"
                    onFileUpload={handleExercicesUpload}
                    className="text-[#00977D] bg-[#E8FAF5]"
                  />
                ) : (
                  <div className="flex flex-row items-center gap-1">
                    <AttachVideoButton
                      onVideoUpload={(file) => handleVideoUpload(index, file)}
                    />
                    <EditLectureModal
                      lectureName={item.title}
                      onSave={(updatedName) =>
                        handleEditLecture(index, updatedName)
                      }
                    />
                    <Button
                      isIconOnly
                      className="text-[#d22b2b] bg-white"
                      onPress={() => handleDeleteLecture(index)}
                    >
                      <Trash2 size={22} />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )
        )}
      </form>

      <DropMenuModelCourseContent
        modalContent={modalContent}
        onOpenChange={onOpenChange}
        isOpen={isOpen}
      />
    </div>
  );
}