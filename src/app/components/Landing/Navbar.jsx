"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import KnowloLogo from "./../../assets/icons/KnowloLogo.svg";
import { Link } from "@nextui-org/react";
import { Button } from "@nextui-org/react";
import SearchInput from "./ui/SearchInput";
import axios from "@/app/axiosHook/Axios";

export default function Navbar() {
  const [role, setRole] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const user = localStorage.getItem("user");
      if (user) {
        try {
          setRole(JSON.parse(user));
        } catch (error) {
          console.error("Failed to parse user data from localStorage:", error);
        }
      }
    }
  }, []);

  const handleLogout = async () => {
    console.log("logout");
    try {
      const res = await axios.get("/auth/logout", {
        withCredentials: true,
      });
      // Handle logout success
      localStorage.removeItem("user");
      window.location.reload();
    } catch (error) {
      // Handle logout error
    }
  };

  return (
    <nav className="flex flex-row  justify-around items-center py-5  flex-wrap  pl-[3%] pr-[2%] z-20">
      <div className="flex flex-row items-center  align-middle gap-2">
        <Image
          src={KnowloLogo}
          alt="logo"
          layout="responsive"
          className=" text-white min-w-8 "
        />
        <h2 className=" text-2xl sm:text-3xl text-[#2F327D]  font-bold ">
          KNOWLO
        </h2>

        {/* only the font will be changed  */}
      </div>

      <SearchInput />
      <div className=" hidden md:flex gap-10 lg:gap-20 justify-end ">
        <Link href="/" underline="hover" className="text-white  font-thin ">
          Home
        </Link>
        <Link
          href="/courses"
          underline="hover"
          className="text-white font-thin"
        >
          Courses
        </Link>
      </div>
      {!role ? (
        <div className="flex gap-4 sm:gap-6">
          <Link href="/login"
              className="text-[#5B5B5B]  bg-white font-medium text-md shadow-md   rounded-full sm:h-11 px-5  sm:px-8"
            >
              Sign In
           
          </Link>

          <Link href="type-user"
            className="text-white  bg-[#99eaeb71] font-medium text-md shadow-md    rounded-full sm:h-11 sm:px-8">
              Sign Up
           </Link>
        </div>
      ) : (
        <Button
          className="text-white  bg-[#00977D] font-medium text-md shadow-md    rounded-full sm:h-11 sm:px-8"
          onPress={handleLogout}
        >
          Logout
        </Button>
      )}
    </nav>
  );
}
