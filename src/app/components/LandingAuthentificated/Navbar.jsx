"use client";

import Image from "next/image";
import KnowloLogo from "./../../assets/icons/KnowloLogoVert.svg";
import { Link } from "@nextui-org/react";
import { Button } from "@nextui-org/react";
import SearchInput from "./ui/SearchInput";
import { Avatar } from "@nextui-org/react";
import Bell from "./../../assets/icons/bell.svg";
import ShoppingCart from "./../../assets/icons/shopping-cart.svg";
import { useEffect, useState } from "react";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@nextui-org/react";
import { useRouter } from "next/navigation";
import axios from "@/app/axiosHook/Axios";

export default function Navbar({ className, query }) {
  const router = useRouter();
  const [role, setRole] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const user = localStorage.getItem("user");
      if (user) {
        setRole(JSON.parse(user)?.userType);
      }
    }
  }, []);

  const handleLogout = async () => {
    console.log("logout");
    try {
      const res = await axios.get("/auth/logout", {
        withCredentials: true,
      });
      console.log(res);
      router.push("/");
    } catch (error) {}
  };

  return (
    <nav
      className={`flex flex-row  justify-around items-center py-5  flex-wrap  pl-[3%] pr-[2%] z-20 ${className}`}
    >
      <div className="flex flex-row items-center  align-middle gap-2">
        <Image
          src={KnowloLogo}
          alt="logo"
          className="  text-[#00977D] fill-[#00977D] min-w-8"
        />
        <h2 className="text-2xl sm:text-3xl text-[#2F327D]  font-bold ">
          KNOWLO
        </h2>
      </div>

      <SearchInput query={query} />
      <div className=" gap-10 lg:gap-20 justify-end  hidden md:flex   ">
        <Link href="/" underline="hover" className=" text-black   ">
          Home
        </Link>
        <Link href="/courses" underline="hover" className=" text-black ">
          Courses
        </Link>
      </div>
      <div className="flex gap-6">
        {/*  <Button isIconOnly className=" rounded-full bg-transparent">
          <Image src={ShoppingCart} alt="Shopping Cart" className="text-md  " />
        </Button>
        <Button isIconOnly className=" rounded-full bg-transparent">
          <Image src={Bell} alt="Bell" className="text-md  " />
        </Button>
 */}
        {role ? (
          <Dropdown className="">
            <DropdownTrigger>
              <Avatar
                src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
                size="md"
                className=" cursor-pointer ml-2"
              />
            </DropdownTrigger>
            <DropdownMenu aria-label="Link Actions">
              {role === "apprenant" && (
                <>
                  <DropdownItem key="dashboardStd" href="/stdDashboard">
                    Dashboard
                  </DropdownItem>
                  <DropdownItem key="settings" href="/myCourses">
                    My courses
                  </DropdownItem>
                </>
              )}
              {role === "formateur" && (
                <>
                  <DropdownItem
                    key="courseCreation"
                    href="/settings/createcourse/1"
                  >
                    Course Creation
                  </DropdownItem>
                  <DropdownItem key="dashboard" href="/settings/dashboard">
                    Dashboard
                  </DropdownItem>
                  <DropdownItem key="courseCreation" href="/settings">
                    Settings
                  </DropdownItem>
                </>
              )}
              {role === "affiliate" && (
                <>
                  <DropdownItem key="myAffiliate" href="/myaffiliate">
                    My Affiliate
                  </DropdownItem>
                  <DropdownItem
                    key="affiliateSettings"
                    href="/settingsaffiliate"
                  >
                    Settings
                  </DropdownItem>
                </>
              )}
              <DropdownItem key="home" href="/">
                Home
              </DropdownItem>
              <DropdownItem key="logout" onPress={() => handleLogout()}>
                Logout
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        ) : (
          <div className="flex gap-4 sm:gap-6">
            <Link href="/login">
              <Button
                auto
                className="text-[#5B5B5B]  bg-white font-medium text-md shadow-md   rounded-full sm:h-11 px-5  sm:px-8"
              >
                Sign In
              </Button>
            </Link>

            <Link href="type-user">
              <Button className="text-white  bg-[#00977D] font-medium text-md shadow-md    rounded-full sm:h-11 sm:px-8">
                Sign Up
              </Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
