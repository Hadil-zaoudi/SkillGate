"use client ";

import Footer from "@/app/components/Landing/Footer";
import Navbar from "@/app/components/LandingAuthentificated/Navbar";
import PrivateRoute from "@/app/components/PrivateRoute";
export default function RootLayout({ children }) {
  return (
    <>
      
      {children}
      <Footer />
    </>
  );
}
