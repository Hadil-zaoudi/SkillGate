import { Button, Input, Select, SelectItem } from "@nextui-org/react";
import Image from "next/image";
import Search from "./../../../assets/icons/Search.svg";

import Form from "next/form";
import SearchFormReset from "../../form/SearchFormReset";
import { redirect } from "next/navigation";

export default function SearchInput({ query }) {
  return (
    <Form
      action="/courses/results-search"
      scroll={false}
      className=" relative flex-1 max-w-xl  "
      id="searchForm"
    >
      <Input
        name="query"
        placeholder="Search courses"
        size="lg"
        radius="full"
        defaultValue={query}
        aria-label=""
        className=" hidden   lg:flex   px-[1%] "
        classNames={{
          input: "placeholder:text-[#08080880]/50 placeholder:text-lg ",
          inputWrapper: "  bg-[#00977D29]/20 ",
        }}
        startContent={
          <Image
            alt="Search Icon"
            src={Search}
            width={22}
            className="text-md  "
          />
        }
      />

      <div className="hidden   lg:flex absolute right-4 top-2  flex-row gap-2">
        {query && <SearchFormReset />}
      </div>
    </Form>
  );
}
