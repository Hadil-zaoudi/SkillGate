"use client";

import Link from "next/link";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import eye from "../../assets/icons/eye.svg";
import eyeclose from "../../assets/icons/eyeclose.svg";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function ResetPassword() {
  const [visible, setVisible] = useState(false);
  const router = useRouter();

  const validationSchema = Yup.object({
    newPassword: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .required("New Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("newPassword"), null], "Passwords must match")
      .required("Confirm Password is required"),
  });

  const initialValues = {
    newPassword: "",
    confirmPassword: "",
  };

  const handleSubmit = (values) => {
    router.push("/login");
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
              <div>Reset Password</div>
            </div>
            <div className="text-[1.4vw] w-[90%] text-center">
              Create your new password
            </div>
            <div className="flex flex-col w-[80%] mt-[3vh]">
              <label className="text-[1.1vw] mb-[1vh]">New Password</label>
              <div className="flex w-[100%] drop-shadow-md bg-slate-50">
                <Field
                  type={visible ? "text" : "password"}
                  className="focus:outline-none bg-slate-50 rounded-md pl-[1vw] h-[6vh] w-[100%]"
                  name="newPassword"
                  placeholder="********"
                />
                <div
                  className="mr-3 mt-[2.5%] ml-3 cursor-pointer"
                  onClick={() => setVisible(!visible)}
                  aria-label="Toggle password visibility"
                >
                  {visible ? <Image src={eye} alt="Show" /> : <Image src={eyeclose} alt="Hide" />}
                </div>
              </div>
              <ErrorMessage
                name="newPassword"
                component="div"
                className="text-red-500 text-sm mt-2"
              />
            </div>

            <div className="flex flex-col w-[80%] mt-[3vh]">
              <label className="text-[1.1vw] mb-[1vh]">Confirm New Password</label>
              <div className="flex w-[100%] drop-shadow-md bg-slate-50">
                <Field
                  type={visible ? "text" : "password"}
                  className="focus:outline-none bg-slate-50 rounded-md pl-[1vw] h-[6vh] w-[100%]"
                  name="confirmPassword"
                  placeholder="********"
                />
                <div
                  className="mr-3 mt-[2.5%] ml-3 cursor-pointer"
                  onClick={() => setVisible(!visible)}
                  aria-label="Toggle password visibility"
                >
                  {visible ? <Image src={eye} alt="Show" /> : <Image src={eyeclose} alt="Hide" />}
                </div>
              </div>
              <ErrorMessage
                name="confirmPassword"
                component="div"
                className="text-red-500 text-sm mt-2"
              />
            </div>

            <button
              type="submit"
              className="bg-[#00977D] mb-[3vh] rounded-md mt-[3vh] text-white w-[80%] h-[6vh] flex justify-center items-center"
              disabled={isSubmitting}
              aria-label="Reset Password"
            >
              Reset Password
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
