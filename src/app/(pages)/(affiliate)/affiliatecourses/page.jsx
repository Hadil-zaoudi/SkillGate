"use client"
import CourseGrid from "@/app/components/affiliatecourse/CourseGrid";
import FilterBar from "@/app/components/affiliatecourse/ui/FilterBar";
import { Suspense } from "react";
import { useState } from "react";

export default function AffiliateCourses() {
   const [selected, setSelected] = useState("All");
  return (
    <Suspense>
      <div className=" flex flex-col gap-12">
        <FilterBar selected={selected} setSelected={setSelected} />
        <CourseGrid selected={selected} />
      </div>
    </Suspense>
  );
}
