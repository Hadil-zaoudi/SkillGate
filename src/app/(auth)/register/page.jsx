"use client";

import Link from "next/link";
import "../login/login.css";
import "./register.css";
import google from "./../../assets/icons/google.svg";
import eye from "./../../assets/icons/eye.svg";
import eyeclose from "./../../assets/icons/eyeclose.svg";
import { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Image from "next/image";
import { useRouter } from "next/navigation";
import axios from "@/app/axiosHook/Axios";

export default function Register() {
  const [visible, setVisible] = useState(false);
  const [userType, setUserType] = useState("");
  const router = useRouter();

  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const type = queryParams.get("userType");
    if (type) {
      setUserType(type);
    }
  }, []);

  const validationSchema = Yup.object({
    firstName: Yup.string().required("First Name is required"),
    lastName: Yup.string().required("Last Name is required"),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .required("Password is required"),
    country: Yup.string().required("Country is required"),
    city: Yup.string().required("City is required"),
  });

  const initialValues = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    country: "",
    city: "",
  };

  const handleSubmit = async (values) => {
    console.log(userType);

    const data = {
      nom: values.firstName,
      prenom: values.lastName,
      email: values.email,
      ville: values.city,
      pays: values.country,
      password: values.password,
      userType: userType || "apprenant",
    };

    try {
      const response = await axios.post("/auth/register", data);
      console.log("Registration successful:", response.data);
      router.push("/login");
    } catch (error) {
      console.error(
        "Registration error:",
        error.response?.data || error.message
      );
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <div className="flex justify-center items-center h-screen bg-slate-100 font-poppins">
          <Form className="w-[45%] h-[95%] bg-white flex flex-col items-center">
            <div className="mt-5 flex font-bold text-[2.5vw]">Sign Up Free</div>
            <div className="text-[1vw]">
              14 day free access to unlimited resources
            </div>

            <div className="flex w-[80%] mt-[3vh] ligne">
              <div className="flex flex-col w-[48%]">
                <div className="flex justify-between items-center">
                  <label className="text-[1vw]" htmlFor="firstName">
                    First Name
                  </label>
                  <ErrorMessage
                    name="firstName"
                    component="div"
                    className="text-red-500 text-sm ml-2"
                  />
                </div>
                <Field
                  className="focus:outline-none rounded-md drop-shadow-md bg-slate-50 pl-[1vw] h-[6vh]"
                  type="text"
                  id="firstName"
                  name="firstName"
                  placeholder="First Name"
                />
              </div>
              <div className="flex flex-col w-[48%]">
                <div className="flex justify-between items-center">
                  <label className="text-[1vw]" htmlFor="lastName">
                    Last Name
                  </label>
                  <ErrorMessage
                    name="lastName"
                    component="div"
                    className="text-red-500 text-sm ml-2"
                  />
                </div>
                <Field
                  className="focus:outline-none rounded-md drop-shadow-md bg-slate-50 pl-[1vw] h-[6vh]"
                  type="text"
                  id="lastName"
                  name="lastName"
                  placeholder="Last Name"
                />
              </div>
            </div>

            <div className="flex ligne w-[80%] mt-[1.5vh]">
              <div className="flex flex-col w-[48%]">
                <div className="flex justify-between items-center">
                  <label className="text-[1vw]" htmlFor="country">
                    Country
                  </label>
                  <ErrorMessage
                    name="country"
                    component="div"
                    className="text-red-500 text-sm ml-2"
                  />
                </div>
                <Field
                  className="focus:outline-none rounded-md drop-shadow-md bg-slate-50 pl-[1vw] h-[6vh]"
                  type="text"
                  id="country"
                  name="country"
                  placeholder="Country"
                />
              </div>
              <div className="flex flex-col w-[48%]">
                <div className="flex justify-between items-center">
                  <label className="text-[1vw]" htmlFor="city">
                    City
                  </label>
                  <ErrorMessage
                    name="city"
                    component="div"
                    className="text-red-500 text-sm ml-2"
                  />
                </div>
                <Field
                  className="focus:outline-none rounded-md drop-shadow-md bg-slate-50 pl-[1vw] h-[6vh]"
                  type="text"
                  id="city"
                  name="city"
                  placeholder="City"
                />
              </div>
            </div>

            <div className="flex flex-col w-[80%] mt-[1.5vh]">
              <div className="flex justify-between items-center">
                <label className="text-[1vw]" htmlFor="email">
                  Email
                </label>
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-sm ml-2"
                />
              </div>
              <Field
                className="focus:outline-none rounded-md drop-shadow-md bg-slate-50 pl-[1vw] h-[6vh]"
                type="email"
                id="email"
                name="email"
                placeholder="Email"
              />
            </div>

            <div className="flex flex-col w-[80%] mt-[1.5vh]">
              <div className="flex justify-between items-center">
                <label className="text-[1vw]" htmlFor="password">
                  Password
                </label>
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-500 text-sm ml-2"
                />
              </div>
              <div className="flex w-[100%] drop-shadow-md bg-slate-50">
                <Field
                  type={visible ? "text" : "password"}
                  className="focus:outline-none bg-slate-50 rounded-md pl-[1vw] h-[6vh] w-[100%]"
                  id="password"
                  name="password"
                  placeholder="********"
                />
                <div
                  className="mr-3 mt-[2.5%] ml-3 cursor-pointer"
                  onClick={() => setVisible(!visible)}
                >
                  {visible ? (
                    <Image src={eye} alt="Show" width={20} height={20} />
                  ) : (
                    <Image src={eyeclose} alt="Hide" width={20} height={20} />
                  )}
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="bg-[#00977D] mb-[2vh] rounded-md mt-[3vh] text-white w-[80%] h-[6vh] flex justify-center items-center"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting" : "Sign Up"}
            </button>

            <hr className="w-[80%]" />
            <div className="mt-[0.5vh]">Or sign up with</div>

            <Link
              href="/login"
              className="border-3 border-[#EBA300] mb-[3vh] rounded-lg mt-[2vh] text-[#EBA300] w-[60%] h-[6.2vh] flex justify-center items-center"
            >
              <div className="flex w-[55%]">
                <Image
                  src={google}
                  alt="Google"
                  width={20}
                  height={20}
                  className="mr-[1vw] w-[1.5vw]"
                />
                <div className="text-center text-[1.2vw]">
                  Sign up with Google
                </div>
              </div>
            </Link>

            <hr className="w-[80%]" />
            <Link
              href="/login"
              className="text-[#001D6C] font-bold mt-[0.5vh] text-[1vw] mb-[3vh]"
            >
              Already have an account? Sign in
            </Link>
          </Form>
        </div>
      )}
    </Formik>
  );
}
