"use client";
import Image from "next/image";
import Link from "next/link";
import point from "@/app/assets/icons/oint.svg";
import comment from "@/app/assets/icons/comment.svg";

export default function AllNotification() {
  const notification = [
    {
      id: 1,
      type: "Course",
      content:
        "teacher pol make updates in his course “2021 ui/ux design with figma”",
      time: "Just Now",
    },
    {
      id: 2,
      type: "Comment",
      content:
        "teacher pol make updates in his course “2021 ui/ux design with figma”",
      time: "Just Now",
    },
    {
      id: 3,
      type: "Course",
      content:
        "teacher pol make updates in his course “2021 ui/ux design with figma”",
      time: "Just Now",
    },
    {
        id: 4,
        type: "Course",
        content:
          "teacher pol make updates in his course “2021 ui/ux design with figma”",
        time: "Just Now",
      },
      {
        id: 5,
        type: "Course",
        content:
          "teacher pol make updates in his course “2021 ui/ux design with figma”",
        time: "Just Now",
      },
      {
        id: 6,
        type: "Course",
        content:
          "teacher pol make updates in his course “2021 ui/ux design with figma”",
        time: "Just Now",
      },
  ];

  return (
    <>
      <div className="w-[90%] flex flex-col gap-y-3">
        {notification.map((notif) => (
          <Link
            href="/stdNotification"
            className="flex justify-between p-5 bg-gray-100 relative overflow-hidden group border-2 border-transparent"
            key={notif.id}
          >
            <div className="flex gap-x-3">
              <div className="flex gap-x-3">
                <Image src={point} alt="point" />
                <div className="flex justify-center items-center gap-x-3">
                  <Image src={comment} alt="img" width={18} height={18} />
                  <div>{notif.type}</div>
                </div>
              </div>
              <div>{notif.content}</div>
            </div>
            <div>{notif.time}</div>

            <div className="absolute inset-0 border-1 border-transparent group-hover:border-[#00977D] group-hover:scale-100 scale-0 transform transition-all duration-300 ease-in-out"></div>
          </Link>
        ))}
      </div>
    </>
  );
}
