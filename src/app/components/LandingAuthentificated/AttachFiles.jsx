import file from "@/app/assets/icons/FileText.svg";
import Image from "next/image";
export default function AttacheFiles() {
    return(
        <>
        <div className="flex w-[90%] items-center p-5 justify-between bg-gray-100">
            <div className="flex">
                <Image  src={file} alt="files"/>
                <div className="ml-3">
                    <div className="text-[11pt]">Create account on webflow</div>
                    <div className="text-[8pt] text-gray-500">12.6 MB</div>
                </div>
            </div>
            <button className="bg-orange-400 text-white w-[10rem] h-[3rem] "><div>Download File</div></button>
        </div>
        </>
    )

}