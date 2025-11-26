"use client";
import { Input } from "@nextui-org/react";

import Form from "next/form";
import ResetButtonSearch from "./ResetButtonSearch";
import { useSearchParams } from "next/navigation";
import { SearchIcon } from "lucide-react";

export default function SearchInputAffiliate({ startingpath }) {
  const [value] = useSearchParams("query");
  const query = value ? value[1] : "";
  const reset = () => {
    const form = document.getElementById("searchFormAffiliate");
    if (form) {
      form.reset();
    }
  };

  return (
  
      <Form
        action={"/affiliatecourses"}
        scroll={false}
        className=" relative flex-1 max-w-lg  "
        id="searchFormAffiliate"
      >
        <Input
          name="query"
          placeholder="Search courses"
          size="lg"
          defaultValue={query}
          aria-label=""
          className=" hidden  rounded-2xl max-w-lg  lg:flex   "
          classNames={{
            input:
              "placeholder:text-[#08080880]/50 placeholder:text-lg focus:bg-blue-500 focus:placeholder:text-white group-data-[focus=true]:text-white group-data-[has-value=true]:focus:text-white",
            inputWrapper:
              " h-16 group-data-[focus=true]:bg-[#2F327DE5]/90      ",
          }}
          startContent={
            <SearchIcon
              size={24}
              className="group-data-[focus=true]:text-slate-400  "
              strokeWidth={"2.5px"}
            />
          }
        />

        <div
          className="hidden   lg:flex absolute right-4 top-[0.95rem]  flex-row gap-2"
          onClick={reset}
        >
          {query && <ResetButtonSearch startingpath={startingpath} />}
        </div>
      </Form>
  
  );
}
