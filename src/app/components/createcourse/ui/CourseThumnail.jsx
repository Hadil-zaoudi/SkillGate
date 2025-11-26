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
import thumnailImg from "@/app/assets/images/thumnailImg.svg";

export default function CourseThumbnail({ onChange }) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [uploadedFile, setUploadedFile] = useState(null);
  const [imageSrc, setImageSrc] = useState(thumnailImg);

  const onDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];
    setUploadedFile(file);
    setImageSrc(URL.createObjectURL(file));
    onOpenChange(false); // Close modal after file upload
    onChange(file); // Notify parent component about the uploaded file
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
    },
  });

  return (
    <div className="flex flex-col ">
      <h1 className="text-lg font-semibold">Course Thumbnail</h1>
      <div className="flex flex-row gap-4 flex-1">
        <Image src={imageSrc} alt="upload" width={240} height={160} />
        <div className="flex flex-col  gap-10 justify-start max-w-sm">
          <p className="text-sm text-gray-500">
            Upload your course Thumbnail here.{" "}
            <b className="text-black">Important guidelines</b>: 1200x800 pixels
            or 12:8 Ratio. Supported format:{" "}
            <b className="text-black">.jpg, .jpeg, or .png</b>
          </p>
          <div>
            <Button
              size="lg"
              radius="none"
              className="text-[#00977D]  px-16 font-bold bg-[#E9F8F3]"
              onPress={onOpen}
            >
              Upload Image
            </Button>
          </div>
        </div>
      </div>

      {/* Modal with Dropzone */}
      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                Upload Image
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
                    <p className="text-green-500">Drop the files here...</p>
                  ) : (
                    <p>Drag & drop your image here, or click to select files</p>
                  )}
                  <p className="text-sm text-gray-500">
                    Only .jpg, .jpeg, and .png formats are supported.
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