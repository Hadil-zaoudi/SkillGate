"use client"
import profile2 from "@/app/assets/images/Image.png";
import circle from "@/app/assets/icons/circle.svg";
import user from "@/app/assets/icons/Users.svg";
import star from "@/app/assets/icons/Star.svg";
import Image from "next/image";
import Link from "next/link";
import facebook from "@/app/assets/icons/facebook.svg";
import twitter from "@/app/assets/icons/twitter 1.svg";
import Envelope from "@/app/assets/icons/Envelope.svg";
import whatsapp from "@/app/assets/icons/whatsapp.svg";
import internet from "@/app/assets/icons/internet.svg";
import youtube from "@/app/assets/icons/youtube 1.svg";
import CourseCard from "@/app/components/Landing/CourseCardTeacher";
import Feedback from "@/app/components/LandingAuthentificated/ui/Feedback";
import { useState } from "react";


export default function TeacharProfile(){
    const [activeLink, setActiveLink] = useState("courses");
    
      const handleLinkClick = (link) => {
        setActiveLink(link);
      };

    return(
        <>
        <div className="overflow-hidden flex flex-col w-full gap-y-2 justify-center items-center">
      
         <div className="flex justify-between items-center w-[90%] rounded-lg shadow-md"> 
          <div className="w-[50%]   pb-5 flex  items-center ">
              <div className="m-6 w-[20%]">
                <Image className="" src={profile2} alt="profile" />
              
               </div> 
              <div className="w-[80%]">
                <div className="font-bold mb-1 mt-3">Instructor</div>
                <div className="text-gray-500">
                  Web designer & Best-Selling Instructor
                </div>
                <div className="md:flex md:flex-row sm:flex sm:flex-col  sm:gap-y-1 justify-around text-[11pt] mt-5">
                  <div className="flex">
                    <div className="mr-2">
                      <Image src={star} alt="profile" />
                    </div>{" "}
                    <div className="mr-1"> 4.9 </div>{" "}
                    <div className="text-gray-500">Course rating</div>
                  </div>
                  <div className="flex">
                    <div className="mr-2">
                      <Image src={user} alt="profile" />
                    </div>{" "}
                    <div className="mr-1"> 222,222 </div>
                    <div className="text-gray-500">Students</div>
                  </div>
                  <div className="flex">
                    <div className="mr-2">
                      <Image src={circle} alt="profile" />
                    </div>
                    <div className="mr-1"> 09 </div>{" "}
                    <div className="text-gray-500">Courses</div>
                  </div>
                </div>
           
               
              </div>
            </div>
            
            <div className="w-[40%] flex flex-col gap-y-3 justify-center items-center p-4"> 
                <div className="flex gap-x-2 justify-center items-center  ">
                    <Image src={internet} alt="internet"/>
                    <Link className="text-[#564FFD] text-[10pt]" href="/">https://www.vako.com</Link>
                </div>
                <div className="flex gap-x-2 ml-3">
            <button className="flex bg-gray-100 pt-2 pb-2 pr-3 pl-3">
              <div className="w-5">
                <Image src={youtube} alt="youtube" />
              </div>
            </button>
            <button className="flex bg-gray-100 pt-2 pb-2 pr-3 pl-3">
              <div className="w-4 flex justify-center items-center">
                {" "}
                <Image src={facebook} alt="facebook" />
              </div>
            </button>
            <button className="flex bg-gray-100 pt-2 pb-2 pr-3 pl-3">
              <div className="w-4 flex justify-center items-center">
                {" "}
                <Image src={twitter} alt="twitter" />
              </div>
            </button>
            <button className="flex bg-gray-100 pt-2 pb-2 pr-3 pl-3">
              <div className="w-4 flex justify-center items-center">
                {" "}
                <Image src={Envelope} alt="Envelope" />
              </div>
            </button>
            <button className="flex bg-gray-100 pt-2 pb-2 pr-3 pl-3">
              <div className="w-4 flex justify-center items-center">
                {" "}
                <Image src={whatsapp} alt="whatsapp" />
              </div>
            </button>
          </div>
                

                <div>

                </div>
            </div>
         </div> 

         <div className="flex w-[90%]">
            <div className="w-[40%] flex flex-col gap-y-2 p-4">
                <div className="text-[14pt] ">About me</div>
                <div className="text-[10pt] text-gray-500">
                    One day Vako had enough with the 9-to-5 grind, or more like 9-to-9 in his case, and quit his job, or more like got himself fired from his own startup.

                    He decided to work on his dream: be his own boss, travel the world, only do the work he enjoyed, and make a lot more money in the process. No more begging for vacation days and living from paycheck to paycheck. After trying everything from e-commerce stores to professional poker his lucky break came when he started freelance design. Vako fell in love with the field that gives him the lifestyle of his dreams.
                    
                    Vako realizes that people who take courses on Udemy want to transform their lives. Today with his courses and mentoring Vako is helping thousands of people transform their lives, just like he did once.</div>

            </div>
            <div className="w-px h-80 mt-2 bg-gray-400"></div>

            <div className=" flex flex-col  gap-y-2 w-[60%] p-4">
               <div className="flex space-x-4">
                  <button 
                   onClick={() => handleLinkClick("courses")}
                   className={activeLink === "courses" ? "border-orange-500 w-1/5  border-b-2  "  : "border-b-2 border-gray-200 w-1/5"}>
                    Courses
                  </button>
                  <button  
                  onClick={() => handleLinkClick("review")}
                  className="w-1/5  border-b-2 focus:outline-none focus:border-orange-500">
                    Review
                  </button>
                </div>
                <div className="flex flex-col w-full courses gap-y-3">
                <div className="mt-3  items-center justify-center w-full flex">
                    <div className=" flex flex-row w-full justify-center items-center flex-wrap gap-x-4 gap-y-16  ">
                        <CourseCard />
                        <CourseCard />
                        <CourseCard />
                        <CourseCard />
                        <CourseCard />
                        <CourseCard />
                      </div>
                    </div>
                    <div className="p-4 font-bold text-[14pt]">Student Feedback</div>
                    <div className="pl-4">
                        <Feedback />
                    </div>
                 </div>

                <div className="review">

                </div>


            </div>
        
        
        
        </div>  


        </div>
        
        
        
        
        </>
    )
}