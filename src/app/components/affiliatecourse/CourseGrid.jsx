"use client";
import React, { useEffect, useState } from "react";
import AffiliateCard from "./ui/AffiliateCard"; // Make sure to create this component

import { useSearchParams } from "next/navigation";
import axios from "@/app/axiosHook/Axios";

const CourseGrid = ({selected}) => {
  const searchParams = useSearchParams();
  const [queryValue, setQueryValue] = useState(searchParams.get("query") || "");
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCourses = async (value) => {
    try {
      const response = await axios.get(
        `/affiliateurs/${value ? `search/?query="${queryValue}"` : selected}`,
        {
          withCredentials: true,
        }
      );
      console.log(response);
      setCourses(response.data);
      setLoading(false);
    } catch (error) {
      setError(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    const query = searchParams.get("query") || "";
    setQueryValue(query);
    fetchCourses(query);
  }, [searchParams, selected]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div
          className="spinner-border animate-spin inline-block w-8 h-8 border-4 rounded-full"
          role="status"
        >
          <span className="visually-hidden">...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-red-500">Error: {error.message}</div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 2xl:grid-cols-4 gap-8 px-[8%] justify-center items-center place-items-center  min-h-96">
      {courses.length === 0 ? (
        <div className="text-center py-8 col-span-full text-2xl">
          No courses found
        </div>
      ) : (
        courses.map((course, index) => (
          <AffiliateCard key={index} course={course} />
        ))
      )}
    </div>
  );
};

export default CourseGrid;
