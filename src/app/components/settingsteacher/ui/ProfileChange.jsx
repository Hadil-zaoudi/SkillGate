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
import Profile from "@/app/assets/images/ProfileChange.svg";

export default function ProfileChange({ className }) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [uploadedImage, setUploadedImage] = useState(null);

  const onDrop = (acceptedFiles) => {
    setUploadedImage(URL.createObjectURL(acceptedFiles[0]));
    onOpenChange(false); // Close modal after image upload
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
    },
  });

  const handleDeleteImage = () => {
    setUploadedImage(null);
  };

  return (
    <>
      <div className={`flex flex-col items-center justify-center ${className}`}>
        <div className="relative flex justify-center h-[320px] w-[250px] overflow-hidden">
          <Image
            src={uploadedImage || Profile}
            alt="Profile Change"
            className="object-fill object-center"
            width={250}
            height={320}
          />
          {uploadedImage && (
            <button
              onClick={handleDeleteImage}
              className="absolute top-2 right-2 bg-red-500 text-white rounded-full  size-6"
            >
              x
            </button>
          )}
        </div>
        <Button
          size="sm"
          className="mt-4 text-[#00977D] font-bold bg-[#E9F8F3]"
          onPress={onOpen}
        >
          Change Profile Picture
        </Button>
      </div>

      {/* Modal for Profile Picture Upload */}
      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                Upload Profile Picture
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
                    <p className="text-green-500">Drop the image here...</p>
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
    </>
  );
}
