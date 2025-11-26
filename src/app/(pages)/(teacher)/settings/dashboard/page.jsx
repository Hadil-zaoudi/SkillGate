import AffiliateSales from "@/app/components/dashboard/AffiliateSales";
import CourseRevenue from "@/app/components/dashboard/CourseRevenue";
import RecentActivity from "@/app/components/dashboard/RecentActivity";
import StatistquesCard from "@/app/components/dashboard/ui/StatistquesCard";
import IconDashboard1 from "@/app/assets/icons/IconDashboard1.svg";
import IconDashboard2 from "@/app/assets/icons/IconDashboard2.svg";
import IconDashboard3 from "@/app/assets/icons/IconDashboard3.svg";
import IconDashboard4 from "@/app/assets/icons/IconDashboard4.svg";
import CourseOverview from "@/app/components/dashboard/CourseOverview";

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-6  py-12 ">
      <div className="flex flex-row  items-center justify-start gap-12 flex-wrap">
        <div className="  grid grid-cols-2 gap-8  pl-40 ">
          <StatistquesCard
            title={"courses"}
            value={956}
            icon={IconDashboard4}
          />
          <StatistquesCard
            title={"Profile views/day"}
            value={241}
            icon={IconDashboard3}
          />
          <StatistquesCard
            title={"Students"}
            value={1674767}
            icon={IconDashboard2}
          />
          <StatistquesCard
            title={"USD Total Earning"}
            value={"$7,461,767"}
            icon={IconDashboard1}
          />
        </div>
        <CourseRevenue />
      </div>
      <div className="flex flex-row gap-12 justify-center flex-wrap ">
        <AffiliateSales />
        <RecentActivity />
      </div>
      <CourseOverview />
    </div>
  );
}
