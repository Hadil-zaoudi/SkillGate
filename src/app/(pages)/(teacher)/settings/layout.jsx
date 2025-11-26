import SideBar from "@/app/components/settingsteacher/SideBar";
import Navbar from "@/app/components/LandingAuthentificated/Navbar";
import PrivateRoute from "@/app/components/PrivateRoute";

export default function RootLayout({ children }) {
  return (
    <PrivateRoute role="formateur">
    <div className="flex  ">
      <SideBar  />
      <main className="flex-1 gap-8 flex flex-col bg-slate-50">
        <Navbar className="pl-[0%] pr-[0%]  " />
      {children}
      </main>
    </div>
    </PrivateRoute>
  );

}
