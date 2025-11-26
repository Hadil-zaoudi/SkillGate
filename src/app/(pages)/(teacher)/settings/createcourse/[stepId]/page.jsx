import AdvancedInformation from "@/app/components/createcourse/AdvancedInformation";
import BasicInformation from "@/app/components/createcourse/BasicInformation";
import Curriculum from "@/app/components/createcourse/Curriculum";
import TopBar from "@/app/components/createcourse/TopBar";
import { redirect } from "next/navigation";

import { Suspense } from "react";
export default async function StepId({ params }) {
  const stepId = await params?.stepId;
  if (stepId > 3 || stepId < 1) {
    redirect("/settings/createcourse/1");
  }
  return (
    <Suspense>
      <TopBar stepId={stepId} />
      {stepId === "1" && <BasicInformation />}
      {stepId === "2" && <AdvancedInformation />}
      {stepId === "3" && <Curriculum />}
    </Suspense>
  );
}
