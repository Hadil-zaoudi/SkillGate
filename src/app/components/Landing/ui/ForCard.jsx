import Image from "next/image";
export default function ForCard({ title, description, image }) {
  return (
    <div className=" flex flex-row gap-6 justify-center items-start ">
      <div className="p-3  flex  bg-white shadow-lg h-[5rem] " >
        <Image src={image} alt="forCard" className="   object-center object-contain  " width={56}   />
      </div>
      <div className="flex flex-col gap-2  sm:max-w-md">
        <h1 className="text-lg sm:text-2xl font-bold">{title}</h1>
        <p className=" sm:text-md  text-[#6D737A] max-w-sm ">{description}</p>
      </div>
    </div>
  );
}