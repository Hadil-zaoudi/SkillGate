"use client";
import React, { useState } from "react";
import { Checkbox, CheckboxGroup, Button, cn } from "@nextui-org/react";

export default function NotificationSettings() {
  const [selected, setSelected] = useState([
    "course-purchase",
    "course-review",
  ]);

  return (
    <div className="inline-flex flex-col pr-20 gap-8 py-8  flex-1">
      <h1 className=" text-2xl font-bold ">Notifications</h1>
      <div className="flex flex-col ">
        <CheckboxGroup
          color="warning"
          value={selected}
          onValueChange={setSelected}
          classNames={{
            wrapper: "flex flex-col gap-5",
            checkbox: "w-4 h-4",
            label: "text-lg",
          }}
          radius="none"
          size="md"
        >
          <Checkbox value="course-purchase">
            I want to know who buy my course.
          </Checkbox>
          <Checkbox value="course-review">
            I want to know who write a review on my course.
          </Checkbox>
          <Checkbox value="lecture-comment">
            I want to know who commented on my lecture.
          </Checkbox>
          <Checkbox value="lecture-like">
            I want to know who liked my lecture.
          </Checkbox>
          <Checkbox value="profile-visit">
            I want to know daily how many people visited my profile.{" "}
          </Checkbox>
          <Checkbox value="lecture-download">
            I want to know who download my lecture attach file.{" "}
          </Checkbox>
        </CheckboxGroup>
      </div>

      <div className="flex ">
        <Button size="lg" className="text-white bg-[#00977D] rounded-2xl">
          Save Changes
        </Button>
      </div>
    </div>
  );
}
