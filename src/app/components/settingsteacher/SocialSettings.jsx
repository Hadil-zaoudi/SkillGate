"use client";
import { useFormik } from "formik";
import * as Yup from "yup";

import { Button } from "@nextui-org/react";
import SocialInput from "./ui/SocialInput";
import {
  Facebook,
  Globe,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
} from "lucide-react";
import axios from "@/app/axiosHook/Axios";
import jwt from "jsonwebtoken";

export default function SocialSettings() {
  // Formik setup
  const formik = useFormik({
    initialValues: {
      personalWebsite: "",
      facebook: "",
      twitter: "",
      instagram: "",
      linkedin: "",
      youtube: "",
    },
    validationSchema: Yup.object({
      personalWebsite: Yup.string().url("Must be a valid URL"),
      facebook: Yup.string().url("Must be a valid URL"),
      twitter: Yup.string().url("Must be a valid URL"),
      instagram: Yup.string().url("Must be a valid URL"),
      linkedin: Yup.string().url("Must be a valid URL"),
      youtube: Yup.string().url("Must be a valid URL"),
    }),
    onSubmit: async (values) => {
      try {
        // Replace `userId` with the actual user ID you want to update
        const userId = jwt.decode(
          JSON.parse(localStorage.getItem("user"))?.token
        )?.id;

        const response = await axios.put(
          `/formateurs/social-profiles/${userId}`,
          values,
          {
            withCredentials: true,
          }
        );
        alert("Social profiles updated successfully!");
        console.log("Response:", response);
      } catch (error) {
        alert("Failed to update social profiles.");
        console.error("Error:", error.response?.data || error.message);
      }
    },
  });

  return (
    <div className="flex flex-col px-4 md:px-20 gap-6 md:gap-12">
      <h1 className="text-2xl md:text-3xl font-bold text-start">
        Social Profile
      </h1>

      <form onSubmit={formik.handleSubmit} className="space-y-4">
        {/* Personal Website */}
        <SocialInput
          placeholder={"Personal website or portfolio url..."}
          label={"Personal Website"}
          image={<Globe className="text-[#F48914] mr-2" />}
          formik={formik.getFieldProps("personalWebsite")}
          isInvalid={
            formik.touched.personalWebsite && !!formik.errors.personalWebsite
          }
          errorMessage={
            formik.touched.personalWebsite && formik.errors.personalWebsite
          }
        />

        {/* Social Media Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <SocialInput
            label={"Facebook"}
            placeholder={"Facebook url..."}
            image={<Facebook className="text-[#F48914] mr-2" />}
            formik={formik.getFieldProps("facebook")}
            isInvalid={formik.touched.facebook && !!formik.errors.facebook}
            errorMessage={formik.touched.facebook && formik.errors.facebook}
          />
          <SocialInput
            label={"Twitter"}
            placeholder={"Twitter url..."}
            image={<Twitter className="text-[#F48914] mr-2" />}
            formik={formik.getFieldProps("twitter")}
            isInvalid={formik.touched.twitter && !!formik.errors.twitter}
            errorMessage={formik.touched.twitter && formik.errors.twitter}
          />
          <SocialInput
            label={"Instagram"}
            placeholder={"Instagram url..."}
            image={<Instagram className="text-[#F48914] mr-2" />}
            formik={formik.getFieldProps("instagram")}
            isInvalid={formik.touched.instagram && !!formik.errors.instagram}
            errorMessage={formik.touched.instagram && formik.errors.instagram}
          />
          <SocialInput
            label={"LinkedIn"}
            placeholder={"LinkedIn url..."}
            image={<Linkedin className="text-[#F48914] mr-2" />}
            formik={formik.getFieldProps("linkedin")}
            isInvalid={formik.touched.linkedin && !!formik.errors.linkedin}
            errorMessage={formik.touched.linkedin && formik.errors.linkedin}
          />
          <SocialInput
            label={"Youtube"}
            placeholder={"Youtube url..."}
            image={<Youtube className="text-[#F48914] mr-2" />}
            formik={formik.getFieldProps("youtube")}
            isInvalid={formik.touched.youtube && !!formik.errors.youtube}
            errorMessage={formik.touched.youtube && formik.errors.youtube}
          />
        </div>

        {/* Save Changes Button */}
        <div className="flex justify-end">
          <Button
            type="submit"
            size="lg"
            className="text-white bg-[#00977D] rounded-2xl"
          >
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
}
