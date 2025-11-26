import MyCourseGrid from "@/app/components/myaffiliate/MyCourseGrid";
import MyFilterBar from "@/app/components/myaffiliate/MyFilterBar";
import { Suspense } from "react";

export default function MyAffiate() {
  return (
    <Suspense>
      <div className=" flex flex-col gap-12">
        <MyFilterBar />
        <MyCourseGrid />
      </div>
    </Suspense>
  );
}
