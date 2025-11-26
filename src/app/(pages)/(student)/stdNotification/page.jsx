"use client";
import { useState } from "react";
import SearchNotif from "@/app/components/student/notification/SearchNotif";
import AllNotification from "@/app/components/student/notification/AllNotification";
import Unread from "@/app/components/student/notification/Unread";
import Important from "@/app/components/student/notification/Important";

export default function Notification() {
  const [activeLink, setActiveLink] = useState("all");

  const handleLinkClick = (link) => {
    setActiveLink(link);
  };

  return (
    <>
      <div className="w-full flex justify-center items-center pb-5">
        <div className="flex flex-col gap-y-3 w-[90%] rounded-lg shadow-lg">
          <div className="flex w-full p-3 justify-between">
            <div className="w-[40%]">
              <SearchNotif />
            </div>
            <div className="p-3 flex gap-x-1">
              You have <p className="text-[#00977D]">100</p> notif
            </div>
          </div>
          <div className="w-full p-3">
            <div className="flex">
              <button
                onClick={() => handleLinkClick("all")}
                className={
                  activeLink === "all"
                    ? "border-gray-500 w-1/3 text-[#00977D] border-b-2 text-left pl-4 pb-2"
                    : "border-transparent w-1/3 text-left pl-4 pb-2"
                }
              >
                20 All
              </button>
              <button
                onClick={() => handleLinkClick("unread")}
                className={
                  activeLink === "unread"
                    ? "border-gray-500 w-1/3 text-[#00977D] border-b-2 text-left pl-4 pb-2"
                    : "border-transparent w-1/3 text-left pl-4 pb-2"
                }
              >
                5 Unread
              </button>
              <button
                onClick={() => handleLinkClick("important")}
                className={
                  activeLink === "important"
                    ? "border-gray-500 w-1/3 text-[#00977D] border-b-2 text-left pl-4 pb-2"
                    : "border-transparent w-1/3 text-left pl-4 pb-2"
                }
              >
                2 Important
              </button>
            </div>
          </div>
          <div className="w-full flex justify-center pb-10">
            {activeLink === "all" && <AllNotification />}
            {activeLink === "unread" && <Unread />}
            {activeLink === "important" && <Important />}
          </div>
        </div>
      </div>
    </>
  );
}
