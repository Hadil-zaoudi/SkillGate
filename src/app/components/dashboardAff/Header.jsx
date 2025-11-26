"use client";
import "@/app/(pages)/(student)/myCart/myCart.css";

export default function Header() {
    return (
        <div className="flex justify-center w-full gap-x-4">
            <div className="flex w-[23%] py-4 box-shadow flex-col gap-y-3 items-center">
                <p>Today&apos;s earnings</p>
                <p className="text-[14pt] font-bold">500.00DZD</p>
            </div>
            <div className="flex w-[23%] box-shadow py-4 flex-col gap-y-3 items-center">
                <p>Today&apos;s earnings</p>
                <p className="text-[14pt] font-bold">500.00DZD</p>
            </div>
            <div className="flex w-[23%] box-shadow py-4 flex-col gap-y-3 items-center">
                <p>Today&apos;s earnings</p>
                <p className="text-[14pt] font-bold">500.00DZD</p>
            </div>
            <div className="flex w-[23%] py-4 box-shadow flex-col gap-y-3 items-center">
                <p>Today&apos;s earnings</p>
                <p className="text-[14pt] font-bold">500.00DZD</p>
            </div>
        </div>
    );
}
