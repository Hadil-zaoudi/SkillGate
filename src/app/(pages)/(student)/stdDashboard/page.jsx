"use client";
import triangle from "@/app/assets/icons/triangle.svg";
import Image from "next/image";
import Link from "next/link";
import { Progress } from "@nextui-org/react";
import BarChart from "@/app/components/student/dashboard/BarChart";
import recentCourse from "@/app/assets/images/recentCourse.png"
import axios from "@/app/axiosHook/Axios";
import { useEffect, useState } from "react";
export default function Dashboard() {
  const [recentCours,setRecentCours]= useState([])

  
  const user_id = 1;
  useEffect(() => {
    const fetchData = async () => {
        try {
            const res = await axios.get(`/apprenant/${user_id}/recent-courses`);
            console.log("recent :",res.data);
            setRecentCours(res.data)
        } catch (error) {
            console.error('Error fetching clients data:', error);
        }
    };

    fetchData();
}, []);


  const recentCourses = [
    { id: 1, img: "/app/assets/images/recentCourse.png", title: "100 tips for pro designer beginners in 60 seconds", subTitle: "The Great designer", time: "3hrs", date: "22 July 2024" },
    { id: 2, img: "/app/assets/images/recentCourse.png", title: "Design trends 2024", subTitle: "Mastering the craft", time: "2hrs", date: "20 July 2024" },
    { id: 3, img: "/app/assets/images/recentCourse.png", title: "Advanced Photoshop techniques", subTitle: "For professionals", time: "4hrs", date: "18 July 2024" },
  ];

  return (
    <>
      <div className="overflow-hidden font-poppins flex flex-col w-[100%] justify-center items-center gap-y-6">
        <div className="flex w-[90%] gap-x-4 justify-center items-center">
          <div className="bg-[#00977D] rounded-md text-white w-[30%] h-28">
            <div className="p-5 w-full flex flex-col gap-y-7">
              <div className="flex w-full justify-between">
                <div className="text-[14pt]">Courses</div>
                <div className="text-[14pt]">5/8</div>
              </div>
              <Progress aria-label="Loading..." color="success" size="lg" value={70} />
            </div>
          </div>

          <div className="bg-[#00977D] rounded-md text-white w-[40%] h-28 flex justify-center items-center">
            <div className="p-4 w-full flex justify-center items-center">
              <div className="w-[80%] flex flex-col gap-y-4">
                <div className="text-[10pt]">
                  100 Tips for pro designer beginners in 60 seconds
                  <div className="text-gray-300 text-[10pt]">The greater designer</div>
                </div>
                <Progress aria-label="Loading..." color="success" size="lg" value={70} />
              </div>
              <div className="w-[20%] flex justify-center items-center">
                <Link href="/">
                  <Image className="w-8" src={triangle} alt="triangle" />
                </Link>
              </div>
            </div>
          </div>
          <Link href="/" className="w-[20%] h-28 border-3 rounded-md border-[#00977D] flex justify-center items-center">
            <div className="w-[70%] text-center text-[#00977D] font-bold">DISCOVER NEW COURSES</div>
          </Link>
        </div>

        <div className="flex w-[90%] gap-x-8 justify-center items-center">
          <div className="w-[50%]  flex flex-col justify-center items-center rounded-xl shadow-lg border-2 border-gray-200">
            <div className="w-[90%] text-left text-[#00977D] mt-3 font-bold">Overview</div>
            <BarChart />
          </div>
          <div className="w-[40%] rounded-xl shadow-lg border-2 border-gray-200">
            <div className="flex flex-col pt-4 pl-4 text-[#00977D]">
              <div className=" font-bold">Recent courses</div>
              <div className="text-[10pt] mb-2">You watched 5 courses this month</div>
            </div>
            {recentCourses.map((course) => (
              <div key={course.id} className="flex items-center">
                <div className="flex justify-center items-center">
                  <Image className="w-28 h-16 rounded-sm ml-3 mb-3 " src={recentCourse} alt={course.title} width={64} height={64} />
                </div>
                <div className="ml-4 flex flex-col">
                  <div className=" font-bold text-[10pt]">{course.title}</div>
                  <div className="text-gray-500 text-[8pt]">{course.subTitle}</div>
                  <div className="flex items-center  text-gray-500 text-sm">
                    <span className="text-[8pt]">{course.time}</span>
                    <span className="ml-4 text-[8pt]">{course.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}