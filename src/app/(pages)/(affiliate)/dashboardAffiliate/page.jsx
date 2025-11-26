"use client";
import Header from "@/app/components/dashboardAff/Header";
import Statistics from "@/app/components/dashboardAff/Statistics";
import "@/app/(pages)/(student)/myCart/myCart.css";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@nextui-org/react";
import { useState } from "react";
import AllNotification from "@/app/components/student/notification/AllNotification";
import CourseGrid from "@/app/components/affiliatecourse/CourseGrid";
import Image from "next/image";
import info from "@/app/assets/icons/info.svg";
import recentCourse from "@/app/assets/images/recentCourse.png";
import Calendar from "@/app/components/dashboardAff/Calendar1";
import { Suspense } from "react";

export default function Dashboard() {
  const [selectedComponent, setSelectedComponent] = useState("Clicks");
  const [showDescription, setShowDescription] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);

  const functionShowCalendar = (show) => {
    setShowCalendar(show);
  };

  const handleClick = (componentName) => {
    setSelectedComponent(componentName);
    setShowDescription(null);
  };

  const handleInfoClick = (component) => {
    setShowDescription(showDescription === component ? null : component);
  };

  const componentStyle = `flex flex-col w-[15%] gap-y-3 justify-center items-center p-2 border-b-4`;

  const recentCourses = [
    {
      id: 1,
      img: "/app/assets/images/recentCourse.png",
      title: "100 tips for pro designer beginners in 60 seconds",
      subTitle: "The Great designer",
      time: "3hrs",
      date: "22 July 2024",
    },
    {
      id: 2,
      img: "/app/assets/images/recentCourse.png",
      title: "Design trends 2024",
      subTitle: "Mastering the craft",
      time: "2hrs",
      date: "20 July 2024",
    },
    {
      id: 3,
      img: "/app/assets/images/recentCourse.png",
      title: "Advanced Photoshop techniques",
      subTitle: "For professionals",
      time: "4hrs",
      date: "18 July 2024",
    },
  ];

  return (
    <Suspense>
      <div className="flex flex-col gap-y-4 justify-center items-center w-full p-4">
        <div className="w-[90%] flex justify-center items-center">
          <Header />
        </div>
        <div className="box-shadow w-[87%] rounded flex flex-col justify-center items-center gap-y-2">
          <div className="w-[87%] flex justify-between items-center p-4">
            <div className="px-3 py-2 cursor-pointer box-shadow rounded">
              <Dropdown>
                <DropdownTrigger>Filter by course</DropdownTrigger>
                <DropdownMenu
                  className="w-[500px] h-80 overflow-y-scroll custom-scrollbar"
                  aria-label="Link Actions"
                >
                  {recentCourses.map((course) => (
                    <DropdownItem
                      key={course.id}
                      className="flex flex-row items-center"
                    >
                      <div className="flex">
                        <Image
                          className="w-44 h-24 rounded-sm ml-3 mb-3"
                          src={recentCourse}
                          alt={course.title}
                          width={64}
                          height={64}
                        />
                        <div className="ml-4 flex flex-col">
                          <div className="font-bold text-[10pt]">
                            {course.title}
                          </div>
                          <div className="text-gray-500 text-[8pt]">
                            {course.subTitle}
                          </div>
                          <div className="flex items-center text-gray-500 text-sm">
                            <span className="text-[8pt]">{course.time}</span>
                            <span className="ml-4 text-[8pt]">
                              {course.date}
                            </span>
                          </div>
                        </div>
                      </div>
                    </DropdownItem>
                  ))}
                </DropdownMenu>
              </Dropdown>
            </div>
            <div className="relative flex flex-col">
              <button
                className="p-2"
                onClick={() => functionShowCalendar(!showCalendar)}
              >
                Nov 02 2021 - Dec 21 2024
              </button>
              {showCalendar && (
                <div className="w-[600px] box-shadow absolute top-10 left-[-500px] z-[50] flex justify-center p-4 bg-white">
                  <Calendar />
                </div>
              )}
            </div>
          </div>
          <Statistics />
        </div>

        <div className="w-[87%] box-shadow py-2 flex justify-center composante relative">
          <div
            className={`${componentStyle} ${
              selectedComponent === "Clicks"
                ? "border-blue-500 cursor-pointer"
                : "border-transparent cursor-pointer"
            }`}
            onClick={() => handleClick("Clicks")}
          >
            <p className="text-md text-center font-medium">Clicks</p>
            <p className="text-2xl font-bold">1000</p>
          </div>

          <div
            className={`${componentStyle} ${
              selectedComponent === "PayOut"
                ? "border-blue-500 cursor-pointer"
                : "border-transparent cursor-pointer"
            }`}
            onClick={() => handleClick("PayOut")}
          >
            <p className="text-md text-center font-medium">PayOut</p>
            <p className="text-2xl font-bold">DZD100</p>
          </div>

          <div
            className={`${componentStyle} ${
              selectedComponent === "conversation"
                ? "border-blue-500 cursor-pointer"
                : "border-transparent cursor-pointer"
            }`}
            onClick={() => handleClick("conversation")}
          >
            <p className="text-md text-center font-medium">Conversation rate</p>
            <p className="text-2xl font-bold">0.14%</p>
          </div>

          <div
            className={`${componentStyle} ${
              selectedComponent === "EPC"
                ? "border-blue-500 cursor-pointer"
                : "border-transparent cursor-pointer"
            }`}
          >
            {showDescription === "EPC" && (
              <div className="box-shadow absolute bg-gray-100 w-[200px] z-[50] p-4 top-16 mt-[-200px]">
                <p className="text-sm">
                  EPC (Earnings Per Click) indique le revenu généré par clic
                  pour vos campagnes affiliées.
                </p>
              </div>
            )}
            <div className="text-md text-center flex gap-x-1 font-medium">
              <p>EPC</p>
              <button onClick={() => handleInfoClick("EPC")}>
                <Image className="w-4" src={info} alt="info" />
              </button>
            </div>
            <p className="text-2xl font-bold">DZD0.1</p>
          </div>
          <div
            className={`${componentStyle} ${
              selectedComponent === "sales"
                ? "border-blue-500 cursor-pointer"
                : "border-transparent cursor-pointer"
            }`}
            onClick={() => handleClick("sales")}
          >
            <p className="text-md text-center font-medium">Sales DZD</p>
            <p className="text-2xl font-bold">DZD100</p>
          </div>

          <div
            className={`${componentStyle} ${
              selectedComponent === "ECR"
                ? "border-blue-500 cursor-pointer"
                : "border-transparent cursor-pointer"
            }`}
          >
            {showDescription === "ECR" && (
              <div className="box-shadow absolute bg-gray-100 z-[50] p-4 top-16 mt-[-200px] w-[200px]">
                <p className="text-sm">
                  ECR (Earnings Conversion Rate) mesure le taux de conversion
                  des clics en ventes ou actions.
                </p>
              </div>
            )}
            <div className="text-md text-center flex gap-x-1 font-medium">
              <p>ECR</p>
              <button onClick={() => handleInfoClick("ECR")}>
                <Image className="w-4" src={info} alt="info" />
              </button>
            </div>
            <p className="text-2xl font-bold">10 %</p>
          </div>
        </div>

        <div className="w-[87%] box-shadow p-6 flex flex-col gap-y-4 scroll-custom h-64">
          <p className="font-bold">Notifications Inbox</p>
          <div className="w-full custom-scrollbar overflow-y-scroll">
            <AllNotification />
          </div>
        </div>

        <div className="w-[87%] box-shadow p-6 flex flex-col gap-y-4">
          <p className="font-bold">Recommended Affiliations</p>
          <CourseGrid />
        </div>
      </div>
    </Suspense>
  );
}
