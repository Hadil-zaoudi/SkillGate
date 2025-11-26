import dynamic from "next/dynamic";
import Footer from "@/app/components/Landing/Footer";
import { Suspense } from "react";
import Navbar from "@/app/components/LandingAuthentificated/Navbar";

// Dynamically import components to reduce initial load
const MyCourses = dynamic(
  () => import("@/app/components/LandingAuthentificated/MyCourses"),
  {
    suspense: true,
  }
);
/* const RecommandedCourses = dynamic(
  () => import("@/app/components/LandingAuthentificated/RecommandedCourses"),
  {
    suspense: true,
  }
); */

export default function Home() {
  return (
    <>
      <Navbar />

      <div className="w-full relative flex flex-col overflow-hidden">
        <MyCourses />
   {/*      <RecommandedCourses /> */}
      </div>
    </>
  );
}
