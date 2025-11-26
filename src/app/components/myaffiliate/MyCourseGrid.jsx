"use client";

import React, { useEffect, useState } from "react";
import MyAffiliateCard from "./ui/MyAffiliateCard";
import axios from "@/app/axiosHook/Axios";

export default function MyCourseGrid() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get("/affiliateurs/all", {
          withCredentials: true,
        });
        setCourses(response.data);
      } catch (error) {
        setError(error.message);
        console.error("Error fetching courses:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) {
    return <div className="text-center py-8">Loading courses...</div>;
  }

  if (error) {
    return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="grid grid-flow-row-dense grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 px-[8%] gap-8 justify-center items-center place-items-center">
      {courses.map((course) => (
        <MyAffiliateCard key={course.id} course={course} />
      ))}
    </div>
  );
}