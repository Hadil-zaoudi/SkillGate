"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "@/app/axiosHook/Axios";
import jwt from "jsonwebtoken";
import "./myCart.css";

import courseImage from "@/app/assets/images/Course image.png";
import starIcon from "@/app/assets/icons/starRating.svg";
import deleteIcon from "@/app/assets/icons/poubelle.svg";

export default function MyCart() {
  const [myCart, setMyCart] = useState([
    {
      id: 1,
      title: "The Ultimate Drawing Course - beginner to Advanced",
      autor: "Ahmed Ahmed",
    },
    {
      id: 2,
      title: "The Ultimate Drawing Course - beginner to Advanced",
      autor: "Ahmed Ahmed",
    },
    {
      id: 3,
      title: "The Ultimate Drawing Course - beginner to Advanced",
      autor: "Ahmed Ahmed",
    },
    {
      id: 4,
      title: "The Ultimate Drawing Course - beginner to Advanced",
      autor: "Ahmed Ahmed",
    },
  ]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  let userId;
  if (typeof window !== "undefined") {
    const userToken = localStorage.getItem("user");
    userId = userToken ? jwt.decode(JSON.parse(userToken)?.token)?.id : null;
  }
  const user_id = userId;

  const fetchCart = async () => {
    try {
      const response = await axios.get("/cart", {
        params: { user_id: user_id },
      });
      setMyCart(response.data);
    } catch (err) {
      setError("Failed to fetch cart items.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (courseId) => {
    const updatedCart = myCart.filter((item) => item.id !== courseId);
    setMyCart(updatedCart);

    try {
      await axios.delete("/cart/remove", {
        data: { user_id: user_id, course_id: courseId },
      });
    } catch (err) {
      setError("Failed to remove item from cart.");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <div className="w-full flex flex-col gap-y-4 justify-center items-center pb-5">
      <div className="w-[80%] h-80 custom-scrollbar flex flex-col gap-y-3">
        {myCart.map((cart) => (
          <div key={cart.id} className="flex w-full gap-x-2 justify-between">
            <div className="flex w-[50%] gap-x-2">
              <Image src={courseImage} alt="course" />
              <div className="flex flex-col gap-y-2 w-full">
                <div className="flex items-center gap-x-1">
                  <Image src={starIcon} alt="star" className="w-3" />
                  <div className="flex gap-x-1">
                    <p className="text-[8pt]">4.6</p>
                    <p className="text-[8pt] text-gray-500">(451,444 Review)</p>
                  </div>
                </div>
                <div className="mb-5">{cart.title}</div>
                <div className="flex items-center gap-x-1">
                  <p className="text-[8pt] text-gray-500">Course by</p>
                  <p className="text-[10pt]">{cart.autor || "Ahmed Ahmed"}</p>
                </div>
              </div>
            </div>
            <div className="flex gap-x-1 items-center justify-center">
              <p className="text-orange-400">${cart.prix || 37.0}</p>
            </div>
            <div className="flex justify-center items-center w-[30%] gap-x-3">
              <Link
                href="/myCart/BuyCourse"
                className="bg-[#00977D] flex justify-center w-[40%] p-2 rounded-lg"
              >
                <div className="text-white test-[10pt]">Buy Now</div>
              </Link>
              <button onClick={() => removeFromCart(cart.id)}>
                <Image src={deleteIcon} alt="delete" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
