"use client";

import Link from "next/link";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";

export default function ForgotPassword() {
  const router = useRouter();

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
  });

  const initialValues = {
    email: "",
  };

  const handleSubmit = (values) => {
    router.push("/Reset-Password");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-slate-100 font-poppins">
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="w-[45%] h-[65%] bg-white flex flex-col items-center">
            <div className="flex items-center justify-center mt-10 font-bold text-[2.7vw] w-[100%]">
              <div>Forgotten your password?</div>
            </div>
            <div className="text-[1.4vw] w-[90%] text-center">
              There is nothing to worry about, we&apos;ll send you a message to help you reset your password
            </div>
            <div className="flex flex-col w-[80%] mt-[10vh]">
              <label className="text-[1vw] mb-[1vh]">Email Address</label>
              <Field
                className="focus:outline-none rounded-md drop-shadow-md bg-slate-50 pl-[1vw] h-[6vh]"
                type="email"
                name="email"
                placeholder="Email"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-sm mt-2"
              />
            </div>
            <button
              type="submit"
              className="bg-[#00977D] mb-[3vh] rounded-md mt-[3vh] text-white w-[80%] h-[6vh] flex justify-center items-center"
              disabled={isSubmitting}
            >
              Send Reset Link
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
