"use client";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "@/app/axiosHook/Axios";
import { Button, Input, Select, SelectItem, Textarea } from "@nextui-org/react";
import ProfileChange from "./ui/ProfileChange";
import jwt from "jsonwebtoken";

export default function AccountSettingForm({ className, isAffiliate }) {
  // Formik setup
  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      username: "",
      phoneNumber: "",
      email: "",
      title: "",
      biography: "",
    },
    validationSchema: Yup.object({
      firstName: Yup.string().required("First Name is required"),
      lastName: Yup.string().required("Last Name is required"),
      username: Yup.string().required("Username is required"),
      phoneNumber: Yup.string()
        .matches(/^[0-9]+$/, "Must be only digits")
        .min(10, "Must be exactly 10 digits")
        .max(10, "Must be exactly 10 digits"),
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      title: Yup.string().max(50, "Title must be 50 characters or less"),
      biography: Yup.string().max(
        500,
        "Biography must be 500 characters or less"
      ),
    }),
    onSubmit: async (values) => {
      try {
        // Replace `userId` with the actual user ID you want to update
       const userId = jwt.decode(JSON.parse(localStorage.getItem("user"))?.token)?.id;
        const response = await axios.put(`formateurs/users/${userId}`, values);
        console.log("Profile updated successfully!");
        console.log("Response:", response.data);
      } catch (error) {
        console.log("Failed to update profile.");
        console.error("Error:", error.response?.data || error.message);
      }
    },
  });

  return (
    <div className="flex flex-col px-20 gap-12">
      <h1 className="text-3xl font-bold text-start">Account settings</h1>

      <form onSubmit={formik.handleSubmit}>
        <div
          className={`grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-4 ${className}`}
        >
          {/* First Name */}
          <Input
            label="First Name*"
            placeholder="First Name"
            radius="none"
            variant="bordered"
            labelPlacement="outside"
            size="lg"
            name="firstName"
            value={formik.values.firstName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            isInvalid={formik.touched.firstName && !!formik.errors.firstName}
            errorMessage={formik.touched.firstName && formik.errors.firstName}
          />

          {/* Last Name */}
          <Input
            label="Last Name*"
            placeholder="Last Name"
            radius="none"
            variant="bordered"
            labelPlacement="outside"
            size="lg"
            name="lastName"
            value={formik.values.lastName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            isInvalid={formik.touched.lastName && !!formik.errors.lastName}
            errorMessage={formik.touched.lastName && formik.errors.lastName}
          />

          {/* Profile Picture */}
          <ProfileChange
            className={`md:col-span-1 md:row-span-4 ${
              isAffiliate && "place-self-end"
            }`}
          />

          {/* Username */}
          <Input
            label="Username*"
            radius="none"
            placeholder="Username"
            variant="bordered"
            labelPlacement="outside"
            className="col-span-2"
            size="lg"
            name="username"
            value={formik.values.username}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            isInvalid={formik.touched.username && !!formik.errors.username}
            errorMessage={formik.touched.username && formik.errors.username}
          />

          {/* Phone Number */}
          <Input
            label="PhoneNumber"
            placeholder="Your Phone number..."
            variant="bordered"
            radius="none"
            className="col-span-2"
            labelPlacement="outside"
            size="lg"
            name="phoneNumber"
            value={formik.values.phoneNumber}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            isInvalid={
              formik.touched.phoneNumber && !!formik.errors.phoneNumber
            }
            errorMessage={
              formik.touched.phoneNumber && formik.errors.phoneNumber
            }
            classNames={{
              inputWrapper: "pl-0",
            }}
            startContent={
              <>
                <div>
                  <Select
                    defaultSelectedKeys={["213"]}
                    size="md"
                    className="w-24 text-[#F48914]"
                    radius="none"
                    classNames={{
                      select: "border-none",
                      trigger:
                        "bg-transparent text-[#F48914] border-r-1 shadow-none",
                      base: "border-none items-center justify-center",
                      mainWrapper: "h-full",
                      value:
                        "group-data-[has-value=true]:text-[#F48914] text-md",
                    }}
                  >
                    <SelectItem key={"213"}>+213</SelectItem>
                    <SelectItem>+212</SelectItem>
                    <SelectItem>+216</SelectItem>
                  </Select>
                </div>
              </>
            }
          />

          {/* Email */}
          <Input
            label="Email*"
            placeholder="Email"
            variant="bordered"
            className="col-span-2"
            radius="none"
            labelPlacement="outside"
            size="lg"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            isInvalid={formik.touched.email && !!formik.errors.email}
            errorMessage={formik.touched.email && formik.errors.email}
          />

          {/* Title and Bio (for non-affiliates) */}
          {!isAffiliate && (
            <>
              <Input
                label="Title"
                placeholder="Your title, profession or job"
                variant="bordered"
                radius="none"
                labelPlacement="outside"
                size="lg"
                className="col-span-3"
                name="title"
                value={formik.values.title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                isInvalid={formik.touched.title && !!formik.errors.title}
                errorMessage={formik.touched.title && formik.errors.title}
                endContent="0/50"
              />
              <Textarea
                label="Bio"
                placeholder="Tell us about yourself"
                variant="bordered"
                radius="none"
                labelPlacement="outside"
                size="lg"
                className="col-span-3"
                name="biography"
                value={formik.values.biography}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                isInvalid={
                  formik.touched.biography && !!formik.errors.biography
                }
                errorMessage={
                  formik.touched.biography && formik.errors.biography
                }
              />
            </>
          )}

          {/* Save Changes Button */}
          <div className="col-span-2">
            <Button
              type="submit"
              size="lg"
              className={`text-white rounded-2xl ${
                isAffiliate ? "bg-[#2F327D]" : "bg-[#00977D]"
              }`}
            >
              Save Changes
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
