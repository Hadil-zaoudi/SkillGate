"use client";

import { Button } from "@nextui-org/react";
import CourseThumnail from "./ui/CourseThumnail";
import CourseTrail from "./ui/CourseTrailer";
import Section from "./ui/Section";
import Link from "next/link";
import NotesPicker from "./ui/texteditor/NotesPicker";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "@/app/axiosHook/Axios";
import React, { useState, useEffect } from "react";

export default function AdvancedInformation() {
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

  const formik = useFormik({
    initialValues: {
      thumbnail: null, // For course thumbnail
      trailer: null, // For course trailer
      whatYouWillLearn: "", // For "What you will learn" section
      targetAudience: "", // For "Target Audience" section
      courseRequirements: "", // For "Course Requirements" section
      courseDescription: "Enter your description <p></p><p></p>",
    },
    validationSchema: Yup.object({
      // Add validation rules if needed
    }),
    onSubmit: async (values) => {
      console.log("Form values:", values);
      try {
        // Create a FormData object
        const formData = new FormData();

        // Append files to FormData
        if (values.thumbnail) {
          formData.append("thumbnail", values.thumbnail);
        }
        if (values.trailer) {
          formData.append("video", values.trailer);
        }

        // Append other fields to FormData
        formData.append("description", values.courseDescription);
        formData.append("audiences", JSON.stringify(values.targetAudience));
        formData.append(
          "prerequisites",
          JSON.stringify(values.courseRequirements)
        );
        formData.append("objectives", JSON.stringify(values.whatYouWillLearn));

        // Send the request with FormData
        const response = await axios.post(
          `/courses/${courseId}/advancedInfo`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
            withCredentials: true,
          }
        );

        alert("Advanced information saved successfully!");
        console.log("Response:", response.data);
        localStorage.setItem("advancedInformation", JSON.stringify(values));
      } catch (error) {
        alert("Failed to save advanced information.");
        console.error("Error:", error.response?.data || error.message);
      }
    },
  });

  return (
    <div className="flex flex-col gap-6 px-6 pb-6">
      <div className="flex flex-row justify-between items-center">
        <h1 className="text-2xl font-bold">
          Advanced Information
          <span className=" block text-red-600 text-sm">
            Save First before Next and save{" "}
          </span>
        </h1>
        <div className="flex flex-row gap-4">
          <Button
            radius="none"
            className="text-[#00977D] bg-white"
            size="md"
            type="submit"
            onPress={formik.handleSubmit}
          >
            Save
          </Button>
        </div>
      </div>

      <form
        onSubmit={formik.handleSubmit}
        className="flex flex-col divide-y-1 divide-slate-300 gap-4 px-4"
      >
        <div className="flex flex-row items-center justify-between">
          <CourseThumnail
            onChange={(file) => formik.setFieldValue("thumbnail", file)}
          />
          <CourseTrail
            onChange={(file) => formik.setFieldValue("trailer", file)}
          />
        </div>

        <NotesPicker
          onChange={(value) => formik.setFieldValue("courseDescription", value)}
        />
        {/* Sections */}
        {[
          { title: "What you will learn", field: "whatYouWillLearn" },
          { title: "Target Audience", field: "targetAudience" },
          { title: "Course Requirements", field: "courseRequirements" },
        ].map((section) => (
          <Section
            key={section.title}
            title={section.title}
            onChange={(values) => formik.setFieldValue(section.field, values)}
          />
        ))}
      </form>

      <div className="flex flex-row px-10 justify-between items-center">
        <Link
          radius="none"
          className="text-[#6E7485] p-4 px-7 border-1 border-gray-100 bg-white"
          size="md"
          href="/settings/createcourse/1"
        >
          Previous
        </Link>
        <span onPress={formik.handleSubmit}>
          <Link
            radius="none"
            className="bg-[#00977D] p-4 px-7 text-white"
            size="md"
            href="/settings/createcourse/3"
          >
            Save & Next
          </Link>
        </span>
      </div>
    </div>
  );
}
