"use client"
import { useState } from "react";
import dashboardActive from "@/app/assets/icons/dashboardActive.svg";
import notifActive from "@/app/assets/icons/notif1.svg";
import livre from "@/app/assets/icons/livre.svg";
import chart from "@/app/assets/icons/chart2.svg";
import dashboard from "@/app/assets/icons/dashboard.svg";
import notif from "@/app/assets/icons/notifActive.svg";
import livreActive from "@/app/assets/icons/livreActive.svg";
import chartActive from "@/app/assets/icons/chart2Active.svg";
import Image from "next/image";
import Link from "next/link";

export default function NavBar() {
  const [activeLink, setActiveLink] = useState("dashboard");

  const handleLinkClick = (link) => {
    setActiveLink(link);
  };

  return (
    <>
      <div className="w-[90%] p-4">
        <div className="flex w-full justify-around">
          <Link
            href="/stdDashboard"
            className="flex gap-x-2 justify-center items-center"
            onClick={() => handleLinkClick("dashboard")}
          >
            <Image
              src={activeLink === "dashboard" ? dashboardActive : dashboard}
              alt="dashboard"
              className="w-4"
            />
            <div className={activeLink === "dashboard" ? "text-[#00977D] "  : "text-gray-500 "}>
              Dashboard
            </div>
          </Link>

          <Link href="/stdNotification"
            className="flex gap-x-2 justify-center items-center"
            onClick={() => handleLinkClick("notif")}
          >
            <Image
              src={activeLink === "notif" ? notifActive : notif}
              alt="notif"
              className="w-4"
            />
            <div className={activeLink === "notif" ? "text-[#00977D]" : "text-gray-500 "}>
              Notification
            </div>
          </Link>

          <Link href="/myCourses"
            className="flex gap-x-2 justify-center items-center"
            onClick={() => handleLinkClick("courses")}
          >
            <Image
              src={activeLink === "courses" ? livreActive : livre}
              alt="courses"
              className="w-4"
            />
            <div className={activeLink === "courses" ? "text-[#00977D]" : "text-gray-500 "}>
              My Courses
            </div>
          </Link>

          <Link href="/myCart"
            className="flex gap-x-2 justify-center items-center"
            onClick={() => handleLinkClick("cart")}
          >
            <Image
              src={activeLink === "cart" ? chartActive : chart}
              alt="cart"
              className="w-4"
            />
            <div className={activeLink === "cart" ? "text-[#00977D]" : "text-gray-500 "}>
              My Cart
            </div>
          </Link>
        </div>
      </div>
    </>
  );
}
