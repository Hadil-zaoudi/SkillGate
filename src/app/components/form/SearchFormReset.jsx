"use client";
import Link from "next/link";
import { redirect } from "next/navigation";


const SearchFormReset = () => {
  const reset = () => {
    const form = document.getElementById("searchForm");
     if (form) {
      form.reset();
      
    } 
  
  };


  return (
    <button
      type="reset"
      className="  bg-black  rounded-full px-[0.68rem] py-1  "
      onClick={reset}
    >
      <Link href="/courses/" className=" text-white  ">
        X
      </Link>
    </button>
  );
};

export default SearchFormReset;
