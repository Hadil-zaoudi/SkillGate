"use client";

import Image from "next/image";
import KnowloLogo from "./../../assets/icons/KnowloLogoVert.svg";
import { Link } from "@nextui-org/react";
import { Button } from "@nextui-org/react";
import { Avatar } from "@nextui-org/react";
import Bell from "./../../assets/icons/bell.svg";


import axios from "@/app/axiosHook/Axios";

import { redirect } from "next/navigation";

export default function NavbarAffiliate() {
  const handleLogout = async () => {
    try {
      await axios.get("/auth/logout", {
        withCredentials: true,
      });

      redirect("/login");
    } catch (error) {}
  };

  return (
    <nav
      className={`flex flex-row   justify-between items-center py-5  flex-wrap  pl-[5%] pr-[3%] z-20`}
    >
      <div className="flex flex-row items-center  align-middle gap-2">
        <Image
          src={KnowloLogo}
          alt="logo"
          className="  text-[#2F327D] fill-[#2F327D] min-w-8"
        />
        <h2 className="text-2xl sm:text-3xl text-[#2F327D]  font-bold ">
          KNOWLO
          <span className=" text-xl sm:text-2xl font-normal">Affiliate</span>
        </h2>

        {/* only the font will be changed  */}
      </div>

      <div className=" gap-10 lg:gap-20 justify-end  hidden md:flex   ">
        <Link
          href="/affiliatecourses"
          underline="hover"
          className=" text-black   "
        >
          Home
        </Link>
        <Link
          href="/dashboardAffiliate"
          underline="hover"
          className=" text-black "
        >
          Dashboard
        </Link>
        <Link href="/courses" underline="hover" className=" text-black ">
          Courses
        </Link>
        <Link href="/myaffiliate" underline="hover" className=" text-black ">
          My Affiliate
        </Link>
      </div>
      <div className="flex gap-6">
        <Button isIconOnly className=" rounded-full bg-transparent">
          <Image src={Bell} alt="Bell" className="text-md  " />
        </Button>
        <Link href="/settingsaffiliate" className=" text-black ">
          <Avatar
            src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
            size="md"
            className=" cursor-pointer ml-2"
            href="/settingsaffiliate"
          />
        </Link>
      </div>
    </nav>
  );
}
