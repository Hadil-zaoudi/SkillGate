import { Button, Input } from "@nextui-org/react";
import SocialInput from "./ui/SocialInput";
import { CreditCard } from "lucide-react";

export default function PaymentCard({isAffiliate}) {
  return (
    <div className="inline-flex flex-col px-20 gap-8 py-8  flex-1 ">
      <h1 className=" text-2xl font-bold "> Payment Card</h1>
      <div className="flex flex-col gap-4 max-w-lg">
        <SocialInput label="Card Holder Name" placeholder="Card Holder Name" />
        <SocialInput
          label="Card Number"
          placeholder="Card Number"
          image={<CreditCard className=" text-[#F48914] mr-2" />}
        />
        <div className="flex flex-row gap-2">
          <SocialInput label="MM/YY" placeholder="MM/YY" />
          <SocialInput label="CVV" placeholder="Security Code" />
        </div>
      </div>
      <div className="flex  justify-between items-center max-w-lg ">
        <Button size="lg" className="text-black  bg-gray-200/80  rounded-2xl">
          Cancel
        </Button>
        <Button
          size="lg"
          className={`text-white  rounded-2xl ${
            isAffiliate ? " bg-[#2F327D]" : "bg-[#00977D]"
          }`}
        >
          Save Changes
        </Button>
      </div>
    </div>
  );
}
