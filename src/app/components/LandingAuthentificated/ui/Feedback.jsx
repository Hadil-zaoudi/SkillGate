"use client";
import { useState } from "react";
import Image from "next/image";
import image from "@/app/assets/images/avata.png";
import commentr from "@/app/assets/icons/ChatsCircle.svg";
import spinner from "@/app/assets/icons/Spinner.svg";
import Rating from "@mui/material/Rating";

const Feedback = () => {
  const [comments, setComments] = useState([
    { id: 1, name: "Cody Fisher", text: "This is a great article!", replies: [] },
    { id: 2, name: "Cody Fisher", text: "This is a great article!", replies: [] },
  ]);
  const [replyText, setReplyText] = useState("");
  const [activeReply, setActiveReply] = useState(null);

  return (
    <div className="">
      {comments.map((comment) => (
        <div key={comment.id} className="mb-5">
          <div className="flex">
            <Image className="h-8" src={image} alt="img" />
            <div className="">
              <div className="ml-3 font-bold text-[10pt]">{comment.name}</div>
              <div className="ml-2"><Rating
                value={5}
                readOnly
                size="small"
                defaultValue={5}
              /></div>
              <div className="text-[10pt] text-gray-500 m-3 ">{comment.text}</div>
            </div>
          </div>
        </div>
      ))}
      <button
        className="w-[20%] text-[10pt] p-2 mb-5 mt-4 ml-2 bg-[#C4E7E1] text-[#00977D]  flex justify-center items-center"
      >
        <div className="">Read more</div>
        
      </button>
    </div>
  );
};

export default Feedback;
