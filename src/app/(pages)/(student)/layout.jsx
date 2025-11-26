"use client ";

import Navbar from "@/app/components/LandingAuthentificated/Navbar";
import Header from "@/app/components/student/dashboard/Header"
import NavBar2 from "@/app/components/student/dashboard/NavBar"
import PrivateRoute from "@/app/components/PrivateRoute";
export default function RootLayout({ children }) {
  return (
    <PrivateRoute role="apprenant">
      <Navbar />
      <div className="flex flex-col gap-y-4 ">
      <Header />
      <hr/>
      <div className="flex justify-center items-center">
      <NavBar2 />
      </div>
      <hr/>
      {children}
      </div>
    </PrivateRoute>
  );
}
