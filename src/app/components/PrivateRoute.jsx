"use client";

import { useEffect, useState } from "react";

import axios from "@/app/axiosHook/Axios";
import { redirect } from "next/navigation";

const PrivateRoute = ({ children, role }) => {
  const [isAuthorized, setIsAuthorized] = useState(false);
  

  useEffect(() => {
    const currentrole = localStorage.getItem("user")
      ? JSON.parse(localStorage.getItem("user"))?.userType
      : null;

    if (!currentrole) {
      redirect("/login");
    } else if (role && currentrole !== role) {
      redirect("/unauthorized");
    } else {
      setIsAuthorized(true);
    }
  }, [role]);

  if (!isAuthorized) {
    return null; // or a loading spinner
  }

  return children;
};

export default PrivateRoute;
