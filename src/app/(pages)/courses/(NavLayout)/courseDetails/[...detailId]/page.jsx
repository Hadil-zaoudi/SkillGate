"use client";
import Rating from "@mui/material/Rating";
import { useState } from "react";
import Image from "next/image";
import profile from "@/app/assets/images/avata.png";
import Comments from "@/app/components/LandingAuthentificated/ui/Comments";
import BuyCourse from "@/app/components/LandingAuthentificated/BuyCourse";
import user from "@/app/assets/icons/Users.svg";
import star from "@/app/assets/icons/Star.svg";
import profile2 from "@/app/assets/images/Image.png";
import circle from "@/app/assets/icons/circle.svg";
import clock from "@/app/assets/icons/Clock.svg";
import play from "@/app/assets/icons/PlayCircle.svg";
import Feedback from "@/app/components/LandingAuthentificated/ui/Feedback";
import Video from "next-video";
import video from "@/../videos/get-started.mp4";
import axios from "@/app/axiosHook/Axios";
import { useEffect } from "react";
import { Suspense } from "react";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@nextui-org/react";
import { useParams } from "next/navigation";

export default function CourseDetails() {
  // const courseId = "projectid"; /* || params?.detailId; */
  /* we will  make server side rendering so we will not use use state anymore  */

  const [coursetitle, setCoursetitle] = useState("");
  const [descp, setdescp] = useState("");
  const [teacherNom, setTeacherNom] = useState("");
  const [teacherPre, setTeacherPre] = useState("");
  const [content, setContent] = useState([]);
  const [videoTest, setVideo] = useState();
  const [thumbnail, setThumbnail] = useState("");

  const { detailId } = useParams();
  console.log(detailId);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`/courses/${detailId[0]}`);

        setCoursetitle(res.data.titre);
        setdescp(res.data.descp);
      } catch (error) {
        console.error("Error fetching clients data:", error);
      }
    };

    fetchData();
  }, []);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`/courses/${detailId[0]}/content`);
        console.log(response.data);
        setTeacherNom(response.data.instructor.nom);
        setTeacherPre(response.data.instructor.prenom);
        setContent(response.data.content);
        setVideo(response.data.course.video || video);
        setThumbnail(response.data.course.thumbnail);
      } catch (error) {
        console.error("Error fetching clients data:", error);
      }
    };

    fetchData();
  }, []);

  // const content = [
  //   {
  //     id: 1,
  //     title: "Description",
  //     content:
  //       "Ce cours est disponible dans le cadre de Lorsque vous vous inscrivez à ce cours, vous devez également sélectionner un programme spécifique.Apprenez de nouveaux concepts auprès d'experts du secteurAcquérez une compréhension de base d'un sujet ou d'un outilDéveloppez des compétences professionnelles avec des projets pratiquesObtenez un certificat professionnel partageable Ce cours est disponible dans le cadre de Lorsque vous vous inscrivez à ce cours, vous devez également sélectionner un programme spécifique.Apprenez de nouveaux concepts auprès d'experts du secteurAcquérez une compréhension de base d'un sujet ou d'un outilDéveloppez des compétences professionnelles avec des projets pratiquesObtenez un certificat professionnel partageable Ce cours est disponible dans le cadre de Lorsque vous vous inscrivez à ce cours, vous devez également sélectionner un programme spécifique.Apprenez de nouveaux concepts auprès d'experts du secteurAcquérez une compréhension de base d'un sujet ou d'un outilDéveloppez des compétences professionnelles avec des projets pratiquesObtenez un certificat professionnel partageableCe cours est disponible dans le cadre de Lorsque vous vous inscrivez à ce cours, vous devez également sélectionner un programme spécifique.Apprenez de nouveaux concepts auprès d'experts du secteurAcquérez une compréhension de base d'un sujet ou d'un outilDéveloppez des compétences professionnelles avec des projets pratiquesObtenez un certificat professionnel partageable Ce cours est disponible dans le cadre de Lorsque vous vous inscrivez à ce cours, vous devez également sélectionner un programme spécifique.Apprenez de nouveaux concepts auprès d'experts du secteurAcquérez une compréhension de base d'un sujet ou d'un outilDéveloppez des compétences professionnelles avec des projets pratiquesObtenez un certificat professionnel partageable",
  //   },
  //   {
  //     id: 3,
  //     title: "Description",
  //     content:
  //       "Ce cours est disponible dans le cadre de Lorsque vous vous inscrivez à ce cours, vous devez également sélectionner un programme spécifique.Apprenez de nouveaux concepts auprès d'experts du secteurAcquérez une compréhension de base d'un sujet ou d'un outilDéveloppez des compétences professionnelles avec des projets pratiquesObtenez un certificat professionnel partageable Ce cours est disponible dans le cadre de Lorsque vous vous inscrivez à ce cours, vous devez également sélectionner un programme spécifique.Apprenez de nouveaux concepts auprès d'experts du secteurAcquérez une compréhension de base d'un sujet ou d'un outilDéveloppez des compétences professionnelles avec des projets pratiquesObtenez un certificat professionnel partageable Ce cours est disponible dans le cadre de Lorsque vous vous inscrivez à ce cours, vous devez également sélectionner un programme spécifique.Apprenez de nouveaux concepts auprès d'experts du secteurAcquérez une compréhension de base d'un sujet ou d'un outilDéveloppez des compétences professionnelles avec des projets pratiquesObtenez un certificat professionnel partageable",
  //   },
  //   {
  //     id: 2,
  //     title: "What you'll learn",
  //     content:
  //       "Ce cours est disponible dans le cadre de Lorsque vous vous inscrivez à ce cours, vous devez également sélectionner un programme spécifique.Apprenez de nouveaux concepts auprès d'experts du secteurAcquérez une compréhension de base d'un sujet ou d'un outilDéveloppez des compétences professionnelles avec des projets pratiquesObtenez un certificat professionnel partageable",
  //   },
  // ];

  const lessons = [
    {
      id: 1,
      lesson: "React 1",
      time: "5h 49m",
    },
    {
      id: 2,
      lesson: "React 1",
      time: "5h 49m",
    },
    {
      id: 3,
      lesson: "React 1",
      time: "5h 49m",
    },
    {
      id: 4,
      lesson: "React 1",
      time: "5h 49m",
    },
  ];

  const [isUser, setIsUser] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [ratingValue, setRatingValue] = useState(4);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="flex flex-col font-poppins w-[100%] justify-center items-center overflow-hidden gap-y-6">
        <div className="bg-[#FFFAF5] w-[90%] rounded-lg flex flex-col pl-14 gap-y-4 ">
          <div className="pt-6 text-[10pt] font-bold">
            <p>Course Details</p>
          </div>
          <div className="text-[14pt] font-bold">
            <p>{coursetitle}</p>
          </div>
          <div className="w-[70%] text-[10pt] text-gray-500">
            <p>{descp}</p>
          </div>
          <div className="flex">
            <div className="text-[#EBA300] text-[10pt] mr-1">{ratingValue}</div>
            <div>
              <Rating
                value={ratingValue}
                readOnly
                size="small"
                defaultValue={2}
              />
            </div>
            <div className="text-[10pt] text-gray-600  ml-1">(8.900)</div>
          </div>
          <div className="flex gap-x-3 mb-6">
            <div className="w-6 flex justify-center items-center">
              <Image src={profile} alt="profile" />
            </div>
            <div>
              <div className="text-[8pt] text-gray-500">Created by :</div>
              <div className="text-[8pt]">
                {teacherNom} {teacherPre}
              </div>
            </div>
          </div>
        </div>

        <div className="md:flex md:flex-row sm:flex sm:flex-col w-[90%] ">
          <div className="flex flex-col md:w-[60%]">
            <div className=" max-h-96 w-full z-0">
              <Video src={videoTest} alt="video">
                {thumbnail && (
                  <Image
                    slot="poster"
                    src={thumbnail}
                    width={800}
                    height={200}
                    alt="thumbnail"
                    className="object-fill object-center  h-full w-full "
                  />
                )}
              </Video>
            </div>
            <div className="mt-5 font-bold">Overview</div>
            <div className="mt-4 flex flex-col gap-y-6">
              {content.map((item) => (
                <div key={item.id} className="flex flex-col gap-y-3">
                  <div className="font-bold">{item.title}</div>
                  <p
                    className={`text-gray-800 ${
                      isExpanded ? "" : "line-clamp-6"
                    } transition-all`}
                  >
                    {item.content}
                  </p>
                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="mt-2 text-orange-500 hover:underline"
                  >
                    {isExpanded ? "Read Less" : "Read More"}
                  </button>
                </div>
              ))}
            </div>
            <div>
              <div className="font-bold pb-2">Course content</div>
              <div className="flex w-[90%] pr-3 justify-between">
                <div className="text-gray-500 pb-3">5 lessons</div>
                <div className="flex md:w-[30%] sm:w-[40%] justify-between">
                  <div className="flex gap-x-1 justify-center items-center">
                    <div className="w-4">
                      <Image src={play} alt="profile" />
                    </div>
                    <div className="text-[10pt] text-gray-500">
                      202 lectures
                    </div>
                  </div>
                  <div className="flex gap-x-1 justify-center items-center">
                    <div className="w-4">
                      <Image src={clock} alt="profile" />
                    </div>
                    <div className="text-[10pt] text-gray-500">19h 30m</div>
                  </div>
                </div>
              </div>
              <div>
                {lessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="flex justify-between border-1 p-4 w-[90%]"
                  >
                    <div className="text-gray-500">{lesson.lesson}</div>
                    <div className="flex gap-x-1 justify-center items-center">
                      <div className="w-4">
                        <Image src={clock} alt="profile" />
                      </div>
                      <div className="text-gray-500 text-[10pt]">
                        {lesson.time}
                      </div>
                    </div>
                  </div>
                ))}
                <button className="flex mb-5 justify-center items-center rounded-md border-2 border-[#00977D] text-[#00977D] font-bold  w-[90%] p-4">
                  <div>See more lessons</div>
                </button>
              </div>
            </div>

            <div className="font-bold pb-5 ">Course Instructor</div>

            <div className="w-[90%]  border-1 pb-5 flex  items-center ">
              {/* <div className="m-6 w-[20%]"> */}
              {/* <Image className="" src={profile2} alt="profile" /> */}
              <Dropdown className="m-6 w-[15%]">
                <DropdownTrigger>
                  <Image
                    src={profile2}
                    alt="profile"
                    className=" cursor-pointer w-[20%] p-3"
                  />
                </DropdownTrigger>
                <DropdownMenu aria-label="Link Actions">
                  <DropdownItem key="Profile" href="/courses/teacherProfile">
                    Profile
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
              {/* </div> */}
              <div className="w-[80%]">
                <div className="font-bold mb-1 mt-3">Instructor</div>
                <div className="text-gray-500">
                  Web designer & Best-Selling Instructor
                </div>
                <div className="md:flex md:flex-row sm:flex sm:flex-col sm:gap-y-1 justify-around text-[11pt] mt-2">
                  <div className="flex">
                    <div className="mr-2">
                      <Image src={star} alt="profile" />
                    </div>{" "}
                    <div className="mr-1"> 4.9 </div>{" "}
                    <div className="text-gray-500">Course rating</div>
                  </div>
                  <div className="flex">
                    <div className="mr-2">
                      <Image src={user} alt="profile" />
                    </div>{" "}
                    <div className="mr-1"> 222,222 </div>
                    <div className="text-gray-500">Students</div>
                  </div>
                  <div className="flex">
                    <div className="mr-2">
                      <Image src={circle} alt="profile" />
                    </div>
                    <div className="mr-1"> 09 </div>{" "}
                    <div className="text-gray-500">Courses</div>
                  </div>
                </div>
                <div className="h-auto relative mt-3 text-[10pt] text-gray-500">
                  <p
                    className={`text-gray-800 ${
                      isExpanded ? "" : "line-clamp-3"
                    } transition-all`}
                  >
                    One day Vako had enough with the 9-to-5 grind, or more like
                    9-to-9 in his case, and quit his job, or more like got
                    himself fired from his own startup. He decided to work on
                    his dream: be his own boss, travel the world, only do the
                    work he enjoyed...
                  </p>
                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="mt-2  text-blue-700 hover:underline"
                  >
                    {isExpanded ? "Read Less" : "Read More"}
                  </button>
                </div>
              </div>
            </div>

            <div className="font-bold mt-8 text-lg mb-5">Students Feedback</div>
            <div className="flex flex-col gap-y-2">
              <Feedback />
            </div>
          </div>
          {isUser && (
            <div className="md:w-[40%] sm:w-full sm:pb-5 flex justify-center">
              <BuyCourse id={detailId[0]} />
            </div>
          )}
        </div>
      </div>
    </Suspense>
  );
}
