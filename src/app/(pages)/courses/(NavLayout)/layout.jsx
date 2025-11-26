"use client ";

import Navbar from "@/app/components/LandingAuthentificated/Navbar";

export default function RootLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
