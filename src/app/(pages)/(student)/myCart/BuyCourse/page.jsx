"use client";
import baridi from "@/app/assets/icons/baridiMob.svg";
import cardPaiement from "@/app/assets/icons/cartePaiement.svg";
import edahabia from "@/app/assets/icons/edahabia.svg";
import plus from "@/app/assets/icons/plus.svg";
import star from "@/app/assets/icons/starRating.svg";
import course from "@/app/assets/images/Course image.png";
import { Radio, RadioGroup } from "@nextui-org/radio";
import Image from "next/image";
import Link from "next/link";



export default function BuyNow() {
  return (
    <div className="w-full flex justify-center py-8">
      <div className="w-[90%] flex justify-center flex-col items-center gap-y-8 bg-white shadow-md rounded-lg p-5 ">
       <div className="w-full flex justify-center  items-center ">
        <div className="w-[50%] flex flex-col items-center bg-gray-100 rounded-lg p-4">
          <div className="w-[80%]">
            <div className="flex items-center mb-4">
              <Image src={cardPaiement} alt="Card Paiement" className="w-5 h-5 mr-2" />
              <h2 className="text-[14pt] font-bold">Payment Options</h2>
            </div>
            <hr className="border-gray-300 mb-4" />

            <RadioGroup
              label="Select your payment method"
              orientation="vertical"
              className="space-y-4"
            >
              <Radio value="DAHABIA" className="flex items-center">
                <div className="flex items-center">
                  <Image src={edahabia} alt="Edahabia" className="w-6 h-6 mr-2" />
                  <span className="text-gray-700">
                    Pay by <span className="font-semibold">DAHABIA</span>
                  </span>
                </div>
              </Radio>
              <hr className="border-gray-300 mb-4" /> 

              <Radio value="CIB" className="flex items-center">
                <div className="flex items-center">
                  <Image src={baridi} alt="BaridiMob" className="w-6 h-6 mr-2" />
                  <span className="text-gray-700">
                    Pay by <span className="font-semibold">CIB</span>
                  </span>
                </div>
              </Radio>
              <hr className="border-gray-300 mb-4" /> 

              <Radio value="Membership" className="flex items-center">
                <div className="flex items-center">
                  <Image src={plus} alt="Plus Membership" className="w-6 h-6 mr-2" />
                  <span className="text-gray-700">
                    Membership (<span className="font-bold">courses included in PLUS</span>)
                  </span>
                </div>
              </Radio>
            </RadioGroup>
          </div>
        </div>

       <div className="w-[50%] flex justify-center items-center">
        <div className="flex flex-col justify-center items-center w-[50%] gap-x-2">
                      <Image src={course} className="w-[80%] mb-4" alt="course" />
                      <div className="flex flex-col w-[80%] gap-y-2  ">
                        <div className="flex  items-center gap-x-1"> 
                          <Image src={star} alt="star" className="w-3" />
                          <div className="flex  gap-x-1">
                            <p className="text-[8pt]">4.6</p>
                            <p className="text-[8pt] text-gray-500">(451,444 Review)</p>
                          </div>
                          </div>
                          <div className=" mb-3 ">
                          The Ultimate Drawing Course - Beginner to Advanced
                          </div>
                          <div className="flex items-center gap-x-1">
                            <p className="text-[8pt] text-gray-500">Course by</p>
                            <p className="text-[10pt] ">Ahmed Ahmed</p>
                          </div>
                        
                  </div>
                  </div>
         </div>
         
         </div>
         <Link href="/courses/BuyCourse" className="w-[10%] text-white flex justify-center rounded-lg bg-[#00977D] p-2 ">
            <div className="">
                Next
            </div>
         </Link>
      </div>
    </div>
  );
}
