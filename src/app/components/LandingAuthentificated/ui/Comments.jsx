"use client"
import { useState } from "react";
import Image from "next/image";
import image from "@/app/assets/images/avata.png"
import commentr from "@/app/assets/icons/ChatsCircle.svg"
import spinner from "@/app/assets/icons/Spinner.svg"
const CommentSection = () => {
  const [comments, setComments] = useState([
    { id: 1, name: "Cody Fisher", text: "This is a great article!", replies: [] },
    { id: 2, name: "Cody Fisher", text: "This is a great article!", replies: [] },

]);
  const [replyText, setReplyText] = useState("");
  const [activeReply, setActiveReply] = useState(null);

  const handleReplyClick = (commentId) => {
    setActiveReply(commentId);
  };

  const handleReplySubmit = (commentId) => {
    if (replyText.trim() !== "") {
      const updatedComments = comments.map((comment) => {
        if (comment.id === commentId) {
          return {
            ...comment,
            replies: [
              ...comment.replies,
              { id: Date.now(), name: "Your Name", text: replyText },
            ],
          };
        }
        return comment;
      });
      setComments(updatedComments);
      setReplyText("");
      setActiveReply(null); 
    }
  };

  return (
    <div className="">
      {comments.map((comment) => (
        <div key={comment.id} className="mb-5">
          <div className="flex">
          <Image className="h-8" src={image} alt="cmntr"/>
           <div className="">
           <div className="ml-3 font-bold text-[10pt]">{comment.name}</div>
            <div className="text-[10pt] text-gray-500 m-3 ">{comment.text}</div>
           <div className="flex ml-3">
            <Image src={commentr} alt="cmntr"/>
            <button
              className="text-[10pt] ml-2 text-gray-500"
              onClick={() => handleReplyClick(comment.id)}
            >
              Reply
            </button>
            </div>
            </div>
            
          </div>

         
          {activeReply === comment.id && (
            <div className="flex">
               
                <div className="flex border-1 p-2 ml-16 mt-4 w-[70%]">
                <Image src={commentr} alt="cmnt2r" className="w-6 h-6 mr-2"/>
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="w-full text-[10pt] focus:outline-none  "
                placeholder="Write your reply..."
              />
              </div>
              <button
                className="w-[20%] mt-4 ml-2 bg-orange-400 text-white flex justify-center items-center"
                onClick={() => handleReplySubmit(comment.id)}
              ><div>
                Post Reply
                </div>
              </button>
            </div>
          )}

          
        </div>
      ))}
     <button
                className="w-[20%] p-2 mb-5 mt-4 ml-2 bg-orange-100 text-[#F48914]  flex justify-center items-center"
              ><div className="">
                Load More
                </div>
                <Image className="ml-2" src={spinner} alt="cmZntr"/>
              </button>
    </div>
  );
};

export default CommentSection;
