"use client";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
} from "@nextui-org/react";
import Image from "next/image";
import { useState } from "react";
import { useDropzone } from "react-dropzone";
import videotrail from "@/app/assets/images/videotrail.svg";
import Video from "next-video";

export default function CourseTrail({ onChange }) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [uploadedVideo, setUploadedVideo] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);

  const onDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];
    setUploadedVideo(file);
    setVideoPreview(URL.createObjectURL(file));
    onOpenChange(false); // Close modal after video upload
    onChange(file); // Notify parent component about the uploaded video
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "video/mp4": [".mp4"],
      "video/quicktime": [".mov"],
    },
  });

  return (
    <div className="flex flex-col">
      <h1 className="text-lg font-semibold">Course Trail</h1>
      <div className="flex flex-row gap-4 flex-1">
        {videoPreview ? (
          <Video src={videoPreview} controls width={240} />
        ) : (
          <Image src={videotrail} alt="upload" width={240} />
        )}
        <div className="flex flex-col gap-4 justify-start max-w-sm">
          <p className="text-sm text-gray-500">
            Students who watch a well-made promo video are 5X more likely to
            enroll in your course. We&apos;ve seen that statistic go up to 10X
            for exceptionally awesome videos.
          </p>
          <div>
            <Button
              size="lg"
              radius="none"
              className="text-[#00977D] px-16 font-bold bg-[#E9F8F3]"
              onPress={onOpen}
            >
              Upload Video
            </Button>
          </div>
        </div>
      </div>

      {/* Modal for Video Upload */}
      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                Upload Video
              </ModalHeader>
              <ModalBody>
                <div
                  {...getRootProps()}
                  className={`p-6 border-dashed border-2 rounded-lg ${
                    isDragActive ? "border-green-500" : "border-gray-300"
                  } flex flex-col items-center justify-center`}
                >
                  <input {...getInputProps()} />
                  {isDragActive ? (
                    <p className="text-green-500">Drop the video here...</p>
                  ) : (
                    <p>Drag & drop your video here, or click to select files</p>
                  )}
                  <p className="text-sm text-gray-500">
                    Supported formats: <b>.mp4</b>, <b>.mov</b>
                  </p>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button color="danger" variant="light" onPress={onClose}>
                  Cancel
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}