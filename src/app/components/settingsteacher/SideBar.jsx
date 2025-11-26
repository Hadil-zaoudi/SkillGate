"use client";

import { Avatar } from "@nextui-org/react";
import {
  ChartNoAxesCombined,
  Circle,
  CirclePlus,
  FolderOpen,
  LogOut,
  Settings,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@nextui-org/react";

export default function SideBar() {
  const currentpage = usePathname();
  console.log(currentpage);

  return (
    <aside className="w-64 bg-white border-r border-1 p-5 flex flex-col min-h-screen items-center">
      <div className="flex flex-col gap-4 justify-end mt-8 items-center">
        <Avatar
          className="w-24 h-24 text-large"
          src="https://i.pravatar.cc/150?u=a04258114e29026708c"
        />
        <h2 className="text-xl font-semibold">Peter Griffin</h2>
      </div>
      <nav className="w-full flex flex-col flex-1 mt-16">
        <h3 className="text-2xl font-semibold   p-2">Account</h3>
        <div className="space-y-1">
          <Link
            href="/settings/dashboard"
            className={`flex flex-row p-2 hover:bg-slate-100 rounded   items-end gap-2 ${
              currentpage === "/settings/dashboard"
                ? "text-[#00977D] font-semibold"
                : ""
            }`}
          >
            <ChartNoAxesCombined className=" object-bottom " />
            <span>Dashboard</span>
          </Link>
          <Link
            href="/settings/createcourse/1"
            className={`flex flex-row gap-2 p-2 hover:bg-slate-100 rounded ${
              currentpage?.slice(0, 23) === "/settings/createcourse/"
                ? "text-[#00977D] font-semibold"
                : ""
            }`}
          >
            <CirclePlus />
            <span>Create New Course</span>
          </Link>

          <Link
            href="/settings/mycourses"
            className={`flex flex-row gap-2 p-2 hover:bg-slate-100 rounded ${
              currentpage === "/settings/mycourses"
                ? "text-[#00977D] font-semibold"
                : ""
            }`}
          >
            <FolderOpen />
            <span>My Courses</span>
          </Link>
          <Link
            href="/settings"
            className={`flex flex-row gap-2 p-2 hover:bg-slate-100 rounded ${
              currentpage === "/settings" ? "text-[#00977D] font-semibold" : ""
            }`}
          >
            <Settings className="object-bottom" />
            <span>Account Settings</span>
          </Link>
        </div>
      </nav>
      <Button
        size="lg"
        className="text-red-500 bg-transparent font-semibold flex flex-row gap-2 mb-32 "
        startContent={<LogOut className="w-6 h-6  rotate-180" />}
      >
        Logout
      </Button>
    </aside>
  );
}
