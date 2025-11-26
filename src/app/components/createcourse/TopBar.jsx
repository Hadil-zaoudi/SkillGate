"use client";

import { usePathname } from "next/navigation";
import { Tabs, Tab } from "@nextui-org/react";
import { Suspense, useEffect, useState } from "react";
import { Layers } from "lucide-react";
import { NotepadText } from 'lucide-react';
import { TvMinimalPlay } from 'lucide-react';

export default function TopBar({ stepId }) {
  const selected = "/settings/createcourse/" + stepId;
  /*  const pathname = usePathname(); */
  const [selectedKey, setSelectedKey] = useState(selected);

  /* useEffect(() => {
    if (pathname) {
      // Corrected console.log statement
      setSelectedKey(pathname); // Update selectedKey when pathname is available
    }
  }, [pathname]); */

  return (
    <Suspense>
      <Tabs
        classNames={{
          tabList:
            "gap-6 w-[80%] relative rounded-none p-0 border-b border-divider",
          cursor: "w-full bg-[#F48914]",
          tab: " w-full h-12  items-center ",
          tabContent: "group-data-[selected=true]:text-[#F48914]",
        }}
        aria-label="Tabs variants"
        variant="underlined"
        selectedKey={selectedKey}
        disabledKeys={["/settings/createcourse/4"]}
      >
        <Tab
          key="/settings/createcourse/1"
          title={
            <div className="flex items-center  space-x-2 ">
              <Layers size={24} />
              <span className="  group-data-[selected=true]:text-[#1D2026]   group-data-[selected=true]:font-bold ">
                Basic Information
              </span>
            </div>
          }
          href="/settings/createcourse/1"
        />
        <Tab
          key="/settings/createcourse/2"
          title={
            <div className="flex items-center  space-x-2 ">
              <NotepadText size={24} />
              <span className="  group-data-[selected=true]:text-[#1D2026]   group-data-[selected=true]:font-bold ">
                Advanced Information
              </span>
            </div>
          }
          href="/settings/createcourse/2"
        />
        <Tab
          key="/settings/createcourse/3"
          title={
            <div className="flex items-center  space-x-2 ">
              <TvMinimalPlay size={24} />
              <span className="  group-data-[selected=true]:text-[#1D2026]   group-data-[selected=true]:font-bold ">
                Curriculum
              </span>
            </div>
          }
          href="/settings/createcourse/3"
        />
      </Tabs>
    </Suspense>
  );
}
