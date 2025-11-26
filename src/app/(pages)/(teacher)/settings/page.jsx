"use client";

import Navbar from "@/app/components/LandingAuthentificated/Navbar";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Input, Button } from "@nextui-org/react";
import AccountSettingForm from "@/app/components/settingsteacher/AccountSettingForm";
import ChangePassword from "@/app/components/settingsteacher/ChangePassword";
import SocialSettings from "@/app/components/settingsteacher/SocialSettings";
import NotificationSettings from "@/app/components/settingsteacher/NotificationSettings";
import PaymentCard from "@/app/components/settingsteacher/PaymentCard";

const AccountSettings = () => {
  // Validation Schema using Yup
  const validationSchema = Yup.object({
    firstName: Yup.string().required("First name is required"),
    lastName: Yup.string().required("Last name is required"),
    username: Yup.string()
      .required("Username is required")
      .min(3, "Must be at least 3 characters"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    birthday: Yup.date().required("Birthday is required"),
    location: Yup.string().required("Location is required"),
    phoneNumber: Yup.string()
      .matches(/^\+?[0-9\s-]+$/, "Invalid phone number format")
      .required("Phone number is required"),
    currentPassword: Yup.string().required("Current password is required"),
    newPassword: Yup.string().min(6, "Must be at least 6 characters"),
    confirmPassword: Yup.string().oneOf(
      [Yup.ref("newPassword"), null],
      "Passwords must match"
    ),
  });

  // Initial Form Values
  const initialValues = {
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    birthday: "",
    location: "",
    phoneNumber: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  };

  // Submit Handler
  const handleSubmit = (values) => {
    console.log("Form Data", values);
    alert("Form submitted successfully!");
  };

  return (
    <>
      <AccountSettingForm className={"max-w-[1300px]"} />
      <SocialSettings />
      <div className="flex flex-row flex-wrap gap-12   justify-center">
        <ChangePassword />
        <NotificationSettings />
      </div>
      <PaymentCard />
    </>
  );
};

export default AccountSettings;
