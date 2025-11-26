"use client";
import React, { useState } from "react";
import PricingCard from "./ui/PricingCard";

export default function PricingPlans() {
  const [billingCycle, setBillingCycle] = useState("monthly");

  const plans = [
    {
      title: "Intro",
      features: [
        "✓ Upload Video up to 720p Resolution",
        "✓ Attachment & Post Scheduling",
        "✓ Set your rates",
        "✓ Exclusive Deals",
        "× Advanced Statistics",
      ],
      price: "123",
      buttonText: "Choose",
      isHighlighted: false,
    },
    {
      title: "Base",
      features: [
        "✓ Upload Video with HD Resolution",
        "✓ Attachment & Post Scheduling",
        "✓ Set your rates",
        "✓ Exclusive Deals",
        "× Advanced Statistics",
      ],
      price: "123",
      buttonText: "Choose",
      isHighlighted: false,
    },
    {
      title: "Pro",
      features: [
        "✓ Upload Video with HD Resolution",
        "✓ Attachment & Post Scheduling",
        "✓ Set your rates",
        "✓ Exclusive Deals",
        "✓ Advanced Statistics",
      ],
      price: "123",
      buttonText: "Try 1 month",
      isHighlighted: true,
      saveText: "Save $40",
    },
  ];

  return (
    <div className="flex flex-col items-center py-12 px-6 bg-white text-center">
      <h1 className="text-3xl font-bold text-[#181059] mb-4">
        The Right Plan for Your Business
      </h1>
      <p className="text-gray-600 mb-6 max-w-xl">
        We have several powerful plans to showcase your business and get
        discovered as a creative entrepreneurs. Everything you need.
      </p>
      {/* temp switch */}
      <div className="flex items-center gap-4 mb-8">
        <span
          className={
            billingCycle === "monthly"
              ? "font-bold text-[#181059]"
              : "text-[#181059]"
          }
        >
          Bill Monthly
        </span>
        <button
          onClick={() =>
            setBillingCycle((prev) =>
              prev === "monthly" ? "annually" : "monthly"
            )
          }
          className={`w-16 h-8 flex items-center bg-[#181059] rounded-full p-1 cursor-pointer transition-all ease-in-out duration-300 ${
            billingCycle === "annually" ? "justify-end" : "justify-start"
          }`}
        >
          <div className="w-5 h-5 bg-[#EDBB01] rounded-full shadow transition-transform ease-in-out duration-300"></div>
        </button>
        <span
          className={
            billingCycle === "annually"
              ? "font-bold text-[#181059]"
              : "text-[#181059]"
          }
        >
          Bill Annually
        </span>
      </div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl justify-center items-center place-items-center">
        {plans.map((plan, index) => (
          <PricingCard key={index} {...plan} />
        ))}
      </div>
    </div>
  );
}
