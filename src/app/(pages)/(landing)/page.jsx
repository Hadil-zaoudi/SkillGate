import Navbar from "../../components/Landing/Navbar";
import TitleComponent from "../../components/Landing/TitleComponent";
import headerbg from "../../assets/images/header-bg.svg";
import Image from "next/image";
import Stats from "../../components/Landing/Stats";
import KnowloDef from "../../components/Landing/KnowloDef";
import Categories from "../../components/Landing/Categories";
import KnowloFor from "../../components/Landing/KnowloFor";
import SearchBand from "../../components/Landing/SearchBand";
import Footer from "../../components/Landing/Footer";
import OurCourse from "../../components/Landing/OurCourse";
import SayAbout from "../../components/Landing/SayAbout";
import RecommandedCourses from "../../components/Landing/RecommandedCourses";
import PricingPlans from "@/app/components/Landing/PricingPlans";

function BackgroundColor() {
  return (
    <div className=" absolute   md:-top-4 w-full">
      <Image src={headerbg} alt="" className="w-full  -z-10" />
    </div>
  );
}

export default function Home() {
  return (
    <div className="w-full relative  flex flex-col overflow-hidden bg-[#F2F2F2]">
      <Navbar />
      <TitleComponent />
      <BackgroundColor />
      <Stats />
      <KnowloDef />
      <Categories />
      <KnowloFor />
      <SearchBand />
      <OurCourse />
      <RecommandedCourses />
      <SayAbout />
      <PricingPlans />
      <Footer />
    </div>
  );
}
