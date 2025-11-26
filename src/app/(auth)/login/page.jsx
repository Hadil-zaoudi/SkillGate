"use client";

import Link from "next/link";
import "./login.css";
import google from "../../assets/icons/google.svg";
import eye from "../../assets/icons/eye.svg";
import eyeclose from "../../assets/icons/eyeclose.svg";
import { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Image from "next/image";
import { redirect, useRouter } from "next/navigation";
import axios from "@/app/axiosHook/Axios";

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string().required("Password is required"),
});

export default function Login() {
  const [visible, setVisible] = useState(false);
  const router = useRouter();
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user")) || null;
    if (user && user?.userType) {
      redirect("/");
    }
  }, []);

  return (
    <div className="flex justify-center items-center  h-screen bg-slate-100 font-poppins">
      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={validationSchema}
        onSubmit={async (values) => {
          try {
            const response = await axios.post("/auth/login", values, {
              withCredentials: true,
            });
            console.log("response", response);
            localStorage.setItem("user", JSON.stringify(response.data));
            /*    document.cookie = `jwt=${response.data.token}; path=/;`; */
            router.push("/");
          } catch (error) {
            alert("Invalid email or password");
            console.log("error", error);
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form className="w-[45%] h-[90%] bg-white flex flex-col items-center">
            <div className="mt-10 flex font-bold text-[3vw]">Welcome Back</div>
            <div className="text-[1.6vw]">Please log in to continue</div>

            <div className="flex flex-col w-[80%] mt-[3vh]">
              <div className="flex justify-between items-center">
                <label className="text-[1.1vw] mb-[1vh]" htmlFor="email">
                  Email Address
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

            <div className="flex flex-col w-[80%] mt-[3vh]">
              <div className="flex justify-between items-center">
                <label className="text-[1.1vw] mb-[1vh]" htmlFor="password">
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
                    <Image src={eye} alt="Show" />
                  ) : (
                    <Image src={eyeclose} alt="Hide" />
                  )}
                </div>
              </div>
            </div>

            <div className="flex w-[80%] space mt-[2.5vh]">
              <div className="flex">
                <input className="w-[1.1vw]" type="checkbox" id="rememberMe" />
                <div className="ml-[0.5vw]">Remember me</div>
              </div>
              <Link href="/Forgot-Password" className="text-[#001D6C]">
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="bg-[#00977D] mb-[3vh] rounded-md mt-[3vh] text-white w-[80%] h-[6vh] flex justify-center items-center"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting" : "Log in"}
            </button>

            <hr className="w-[80%]" />
            <div className="mt-[2vh]">Or log in with</div>
            <Link
              href="/login"
              className="border-3 border-[#EBA300] mb-[3vh] rounded-lg mt-[2vh] text-[#EBA300] w-[60%] h-[6.2vh] flex justify-center items-center"
            >
              <div className="flex w-[55%]">
                <Image
                  src={google}
                  alt="Google"
                  className="mr-[1vw] w-[1.5vw]"
                />
                <div className="text-center text-[1.2vw]">
                  Sign in with Google
                </div>
              </div>
            </Link>
            <hr className="w-[80%]" />
            <Link
              href="/type-user"
              className="text-[#001D6C] font-bold mt-[0.5vh] text-[1vw] mb-[3vh]"
            >
              No account yet? Sign Up
            </Link>
          </Form>
        )}
      </Formik>
    </div>
  );
}
