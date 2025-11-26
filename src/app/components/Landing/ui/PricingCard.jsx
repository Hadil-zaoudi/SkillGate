import { Button } from "@nextui-org/react";
import React from "react";

function PricingCard({
    title,
    features,
    price,
    isHighlighted,
    buttonText,
    saveText,
}) {
    return (
        <div
            className={`px-5 pb-8 pt-6 max-w-full sm:max-w-[19rem] rounded-3xl flex flex-col gap-6 ${
                isHighlighted
                    ? "bg-[#181059] text-white"
                    : "bg-white border text-[#181059]"
            }`}
        >
            <div className="flex flex-row justify-between items-center px-4">
                <h2 className="text-xl sm:text-2xl font-semibold">{title}</h2>
                {isHighlighted && saveText && (
                    <span className="bg-white text-[#8645FF] text-sm font-bold px-2 py-1 rounded-lg">
                        {saveText}
                    </span>
                )}
            </div>

            {/* Features */}
            <ul
                className={`text-left space-y-3 max-w-full sm:max-w-[18rem] h-auto sm:h-[200px] ${
                    isHighlighted ? "" : "text-gray-600"
                }`}
            >
                {features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                ))}
            </ul>

            <p className="text-2xl sm:text-3xl font-bold text-start">
                <span className="text-xl sm:text-2xl">{"$"}</span>
                {price} <span className="text-medium font-light">/month</span>
            </p>
            <Button
                size="lg"
                className={`w-full py-2 rounded-lg font-bold ${
                    isHighlighted
                        ? "bg-[#8645FF] text-xl text-white"
                        : "bg-[#F8F4FF] text-[#8645FF]"
                }`}
            >
                {buttonText}
            </Button>
        </div>
    );
}

export default PricingCard;
