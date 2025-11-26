"use client";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Button } from "@nextui-org/react";
import PasswordInput from "./PasswordInput";
import axios from "@/app/axiosHook/Axios";
import jwt from "jsonwebtoken";


export default function ChangePassword({ isAffiliate }) {
  // Formik setup
  const formik = useFormik({
    initialValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object({
      currentPassword: Yup.string().required("Current Password is required"),
      newPassword: Yup.string()
        .required("New Password is required")
        .min(8, "Password must be at least 8 characters")
        .matches(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
          "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
        ),
      confirmPassword: Yup.string()
        .required("Confirm Password is required")
        .oneOf([Yup.ref("newPassword"), null], "Passwords must match"),
    }),
    onSubmit: async (values) => {
      try {
        // Replace `userId` with the actual user ID you want to update
       const userId = jwt.decode(JSON.parse(localStorage.getItem("user"))?.token)?.id;
        const response = await axios.put(`/change-password/${userId}`, {
          currentPassword: values.currentPassword,
          newPassword: values.newPassword,
        });
        console.log("Password changed successfully!");
        console.log("Response:", response.data);
      } catch (error) {
        console.log("Failed to change password.");
        console.error("Error:", error.response?.data || error.message);
      }
    },
  });

  return (
    <div className="inline-flex flex-col pl-20 gap-8 py-8 flex-1">
      <h1 className="text-2xl font-bold">Change password</h1>

      <form onSubmit={formik.handleSubmit} className=" space-y-4">
        <div className="flex flex-col gap-4">
          {/* Current Password */}
          <PasswordInput
            label="Current Password"
            {...formik.getFieldProps("currentPassword")}
            isInvalid={formik.touched.currentPassword && !!formik.errors.currentPassword}
            errorMessage={formik.touched.currentPassword && formik.errors.currentPassword}
          />

          {/* New Password */}
          <PasswordInput
            label="New Password"
            {...formik.getFieldProps("newPassword")}
            isInvalid={formik.touched.newPassword && !!formik.errors.newPassword}
            errorMessage={formik.touched.newPassword && formik.errors.newPassword}
          />

          {/* Confirm Password */}
          <PasswordInput
            label="Confirm Password"
            {...formik.getFieldProps("confirmPassword")}
            isInvalid={formik.touched.confirmPassword && !!formik.errors.confirmPassword}
            errorMessage={formik.touched.confirmPassword && formik.errors.confirmPassword}
          />
        </div>

        {/* Save Changes Button */}
        <div className="flex">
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
      </form>
    </div>
  );
}
