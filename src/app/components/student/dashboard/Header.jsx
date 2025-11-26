"use client";
import { useState } from "react";
import Image from "next/image";
import profile from "@/app/assets/images/profilestd.png";
import settings from "@/app/assets/icons/settings.svg";
import logout from "@/app/assets/icons/logout.svg";
import Settings from "./Settings";
import close from "@/app/assets/icons/close.svg"
import Link from "next/link";
import axios from "@/app/axiosHook/Axios";
import { useEffect } from "react";
export default function Header() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [userName,setUserName] = useState("Ahmed")
  const [lastName,setLastName] = useState("Ahmed")
  const [email,setEmail] = useState("Ahmed@estin.dz")
  const [phone,setPhone] = useState("+213554024455")

  const handleLogout = async () => {
    try {
      const response = await axios.get('/auth/logout');
      console.log('Logout successful:', response.data);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };
  
  useEffect(() => {
    const fetchData = async () => {
        try {
            const res = await axios.get("/apprenant", {
                withCredentials: true
            });
            console.log(res.data)
             setUserName(res.data.first_name)
            setLastName(res.data.last_name)
            setPhone(res.data.phone)
            setEmail(res.data.email)

        } catch (error) {
            console.error('Error fetching clients data:', error);
        }
    };

    fetchData();
}, []);

  


  return (
    <>
      <div className="flex justify-around w-full ">
        <div className="flex justify-center items-center gap-x-2">
          <Image className="w-20" src={profile} alt="profile" />
          <div className="flex flex-col gap-y-1">
            <div className="text-gray-500 text-[10pt]">UserName</div>
            <div className="text-[10pt]">{userName} {lastName}</div>
          </div>
        </div>
        <div className="flex flex-col gap-y-1 justify-center items-center">
          <div className="text-gray-500 text-[10pt]">{phone}</div>
          <div className="text-[10pt]">{email}</div>
        </div>
        <div className="flex gap-x-4 justify-center items-center">
          <button
            onClick={() => setIsSettingsOpen(true)}
            className="rounded-sm flex p-4 h-4 justify-center items-center text-white bg-[#00977D]"
          >
            <div className="flex gap-x-1">
              <Image className="w-4" src={settings} alt="settings" />
              <div className="text-[10pt]">Settings</div>
            </div>
          </button>
          <Link href="/" className="flex gap-x-1">
            <Image className="w-4" src={logout} alt="logout" />
            <button onClick={handleLogout} className="text-[#FF0000] text-[11pt]">Logout</button>
          </Link>
        </div>
      </div>

     
      {isSettingsOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-[9999]"
        >
          <div className="bg-white p-6 rounded-lg shadow-lg w-[90%] h-[90%] relative z-[10000]">
            
            <button
              onClick={() => setIsSettingsOpen(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
            >
            <Image src={close} alt="close" />
            </button>
            <Settings />
          </div>
        </div>
      )}
    </>
  );
}
