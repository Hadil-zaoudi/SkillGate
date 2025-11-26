"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import { Button, Input, Select, SelectItem } from "@nextui-org/react";
import Link from "next/link";
import axios from "@/app/axiosHook/Axios";

export default function BasicInformation() {
  // Formik setup
  const formik = useFormik({
    initialValues: {
      title: "",
      subtitle: "",
      allowAffiliating: "",
      category: "",
      topic: "",
      language: "",
      level: "",
      duration: "",
      durationUnit: "Hours", // Default duration unit
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Title is required"),
      subtitle: Yup.string().required("Subtitle is required"),
      allowAffiliating: Yup.string().required("This field is required"),
      category: Yup.string().required("Category is required"),
      topic: Yup.string().required("Topic is required"),
      language: Yup.string().required("Language is required"),
      level: Yup.string().required("Level is required"),
      duration: Yup.number()
        .required("Duration is required")
        .positive("Duration must be a positive number"),
    }),
    onSubmit: async (values) => {
      try {
        // Map form values to the backend's expected request body
        const requestBody = {
          titre: values.title,
          sous_titre: values.subtitle,
          autorise_affiliation: values.allowAffiliating === "yes", // Convert "yes" to true, "no" to false
          categorie: values.category,
          nombre_quizzes: 0, // Default value (can be updated if needed)
          nombre_exercices: 0, // Default value (can be updated if needed)
          sujet: values.topic,
          langue: values.language,
          niveau: values.level,
          duree: parseInt(values.duration), // Convert duration to a number
        };

        const response = await axios.post("courses/basicInfo", requestBody, {
          withCredentials: true,
        });
        console.log("Basic information saved successfully!", response.data.id);
        alert("Basic information saved successfully!");
        localStorage.setItem(
          "basicInformation",
          JSON.stringify({ ...values, id: response.data.id })
        );
      } catch (error) {
        alert("Failed to save basic information.");
        console.error("Error:", error.response?.data || error.message);
      }
    },
  });

  return (
    <div className="flex flex-col gap-6 px-6 pb-6">
      <div className="flex flex-row justify-between items-center">
        <h1 className="text-2xl font-bold">
          Basic Information
          <span className=" block text-red-600 text-sm">
            Save First before Next and save{" "}
          </span>
        </h1>
        <div className="flex flex-row gap-4">
          <Button
            radius="none"
            className="text-[#00977D] bg-white"
            size="md"
            onClick={formik.handleSubmit}
          >
            Save
          </Button>
        </div>
      </div>

      <form onSubmit={formik.handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 px-4">
          {/* Title */}
          <Input
            label="Title"
            placeholder="Enter course title"
            className="w-full"
            labelPlacement="outside"
            variant="bordered"
            size="lg"
            radius="none"
            {...formik.getFieldProps("title")}
            isInvalid={formik.touched.title && !!formik.errors.title}
            errorMessage={formik.touched.title && formik.errors.title}
          />

          {/* Subtitle */}
          <Input
            label="Subtitle"
            placeholder="Enter course subtitle"
            className="w-full"
            labelPlacement="outside"
            variant="bordered"
            size="lg"
            radius="none"
            {...formik.getFieldProps("subtitle")}
            isInvalid={formik.touched.subtitle && !!formik.errors.subtitle}
            errorMessage={formik.touched.subtitle && formik.errors.subtitle}
          />

          {/* Course Allow Affiliating */}
          <Select
            label="Course Allow Affiliating"
            placeholder="Select yes or no"
            className="w-full max-w-lg"
            labelPlacement="outside"
            variant="bordered"
            size="lg"
            radius="none"
            selectedKeys={
              formik.values.allowAffiliating
                ? [formik.values.allowAffiliating]
                : []
            }
            onChange={(value) =>
              formik.setFieldValue("allowAffiliating", value.target.value)
            }
            onBlur={formik.handleBlur}
            isInvalid={
              formik.touched.allowAffiliating &&
              !!formik.errors.allowAffiliating
            }
            errorMessage={
              formik.touched.allowAffiliating && formik.errors.allowAffiliating
            }
          >
            <SelectItem value="yes">Yes</SelectItem>
            <SelectItem value="no">No</SelectItem>
          </Select>

          {/* Course Category */}
          <Select
            label="Course Category"
            placeholder="Select a category"
            className="w-full max-w-lg"
            labelPlacement="outside"
            variant="bordered"
            size="lg"
            radius="none"
            selectedKeys={
              formik.values.category ? [formik.values.category] : []
            }
            onChange={(value) =>
              formik.setFieldValue("category", value.target.value)
            }
            onBlur={formik.handleBlur}
            isInvalid={formik.touched.category && !!formik.errors.category}
            errorMessage={formik.touched.category && formik.errors.category}
          >
            <SelectItem value="1">Dev</SelectItem>
            <SelectItem value="2">Music</SelectItem>
            <SelectItem value="4">Design</SelectItem>
            <SelectItem value="5">Business</SelectItem>
            <SelectItem value="3">Others</SelectItem>
          </Select>

          {/* Course Topic */}
          <Input
            label="Course Topic"
            placeholder="What is primarily taught in your course?"
            className="w-full"
            labelPlacement="outside"
            variant="bordered"
            size="lg"
            radius="none"
            {...formik.getFieldProps("topic")}
            isInvalid={formik.touched.topic && !!formik.errors.topic}
            errorMessage={formik.touched.topic && formik.errors.topic}
          />

          {/* Course Language, Level, and Duration */}
          <div className="flex flex-row justify-start items-center gap-4 w-[75%]">
            <Select
              label="Course Language"
              placeholder="Select a language"
              labelPlacement="outside"
              variant="bordered"
              size="lg"
              radius="none"
              selectedKeys={
                formik.values.language ? [formik.values.language] : []
              }
              onChange={(value) =>
                formik.setFieldValue("language", value.target.value)
              }
              onBlur={formik.handleBlur}
              isInvalid={formik.touched.language && !!formik.errors.language}
              errorMessage={formik.touched.language && formik.errors.language}
            >
              <SelectItem value="1">English</SelectItem>
              <SelectItem value="2">Spanish</SelectItem>
              <SelectItem value="3">French</SelectItem>
            </Select>

            <Select
              label="Course Level"
              placeholder="Select a level"
              labelPlacement="outside"
              variant="bordered"
              size="lg"
              radius="none"
              selectedKeys={formik.values.level ? [formik.values.level] : []}
              onChange={(value) =>
                formik.setFieldValue("level", value.target.value)
              }
              onBlur={formik.handleBlur}
              isInvalid={formik.touched.level && !!formik.errors.level}
              errorMessage={formik.touched.level && formik.errors.level}
            >
              <SelectItem value="1">Beginner</SelectItem>
              <SelectItem value="2">Intermediate</SelectItem>
              <SelectItem value="3">Advanced</SelectItem>
            </Select>

            <Input
              label="Duration"
              placeholder="Enter course duration"
              labelPlacement="outside"
              variant="bordered"
              type="number"
              size="lg"
              radius="none"
              {...formik.getFieldProps("duration")}
              isInvalid={formik.touched.duration && !!formik.errors.duration}
              errorMessage={formik.touched.duration && formik.errors.duration}
              classNames={{
                inputWrapper: "pr-0",
              }}
              endContent={
                <Select
                  className="w-[9.5rem]"
                  radius="none"
                  size="md"
                  defaultSelectedKeys={[formik.values.durationUnit]}
                  onChange={(value) =>
                    formik.setFieldValue("durationUnit", value.target.value)
                  }
                  classNames={{
                    select: "border-none",
                    trigger: "bg-transparent shadow-none pr-0",
                    base: "border-none items-center justify-center",
                    mainWrapper: "h-full",
                    value: "group-data-[has-value=true]:text-gray-700 text-md",
                  }}
                >
                  <SelectItem key="Hours">Hours</SelectItem>
                  <SelectItem key="Days">Days</SelectItem>
                  <SelectItem key="Weeks">Weeks</SelectItem>
                </Select>
              }
            />
          </div>
        </div>

        {/* Cancel and Save & Next Buttons */}
        <div className="flex flex-row justify-between px-10 items-center">
          <Button
            radius="none"
            className="text-[#6E7485] border-1 border-gray-100 bg-white"
            size="lg"
          >
            Cancel
          </Button>
          <span onClick={formik.handleSubmit}>
            <Link
              radius="none"
              className="bg-[#00977D] p-4 px-7 text-white"
              size="md"
              href="/settings/createcourse/2"
            >
              Save & Next
            </Link>
          </span>
        </div>
      </form>
    </div>
  );
}
