"use client";
import Link from "next/link";
import { redirect } from "next/navigation";

const ResetButtonSearch = ({startingpath}) => {
  return (
    <Link
      href={startingpath}
      className=" text-white  bg-black  rounded-full px-[0.68rem] py-1 "
    >
      X
    </Link>
  );
};

export default ResetButtonSearch;
