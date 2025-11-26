
import { BriefcaseBusiness, Camera, Database, FileCode, GraduationCap, HeartPulse, Lightbulb, MicVocal, Music2, PenTool, Sun, Waypoints } from "lucide-react";



const categories = [
    {
      id: 1,
      name: "Design",
      image: <PenTool size={36} className="mx-4" strokeWidth={"1px"} />
    },
    {
      id: 2,
      name: "Development",
      image: <FileCode size={36} className="mx-4" strokeWidth={"1px"} />
    },
    {
      id: 3,
      name: "Marketing",
      image: <MicVocal size={36} className="mx-4" strokeWidth={"1px"}/>
    },
    {
      id: 4,
      name: "Business",
      image: <BriefcaseBusiness size={36} className="mx-4"  strokeWidth={"1px"}/>
    },
    {
      id: 5,
      name: "Lifestyle",
      image: <Sun size={36} className="mx-4" strokeWidth={"1px"} />
    },
    {
      id: 6,
      name: "Photography",
      image: <Camera size={36} className="mx-4"  strokeWidth={"1px"} />
    },
    {
      id: 7,
      name: "Music",
      image :<Music2 size={36} className="mx-4" strokeWidth={"1px"} />
    },
    {
      id: 8,
      name: "Data Science",
      image :<Database size={36} className="mx-4" strokeWidth={"1px"} />
    },
    {
      id: 9,
      name: "Personal Development",
      image : <Lightbulb size={36} className="mx-4" strokeWidth={"1px"} />
    },
    {
      id: 10,
      name: "Health & Fitness",
      image : <HeartPulse size={36} className="mx-4" strokeWidth={"1px"}/>
    },
    {
      id: 11,
      name: "Finance",
      image :<Waypoints size={36} className="mx-4" strokeWidth={"1px"} />
    },
    {
      id: 12,
      name: "Teaching",
      image: <GraduationCap size={36} className="mx-4"  strokeWidth={"1px"}/>
    },  
  ];
   
export default categories;