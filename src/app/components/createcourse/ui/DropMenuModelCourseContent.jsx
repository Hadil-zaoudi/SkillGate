"use client";
import { useState } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  Textarea,
  useDisclosure,
} from "@nextui-org/react";
import { useDropzone } from "react-dropzone";

export default function DropMenuModelCourseContent({
  isOpen,
  onOpenChange,
  modalContent,
}) {
  const [filePreview, setFilePreview] = useState(null); // To handle preview of uploaded file/video

  // Handle dropdown item click

  // Handle file drop or selection
  const onDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];
    setFilePreview(URL.createObjectURL(file)); // Preview the file or video
  };

  // Setup react-dropzone for file uploads
  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: modalContent === "video" ? "video/*" : "*/*", // Restrict file types based on modal type
  });
  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              {modalContent === "video" && "Upload Video"}
              {modalContent === "file" && "Attach File"}
              {modalContent === "description" && "Enter Description"}
            </ModalHeader>
            <ModalBody>
              {/* File dropzone for video or file */}
              {modalContent === "video" && (
                <div
                  {...getRootProps()}
                  className="p-6 border-dashed border-2 rounded-lg flex flex-col items-center justify-center"
                >
                  <input {...getInputProps()} />
                  <p>Drag & drop your video here, or click to select a file</p>
                  {filePreview && (
                    <video src={filePreview} controls width="240" />
                  )}
                </div>
              )}

              {modalContent === "file" && (
                <div
                  {...getRootProps()}
                  className="p-6 border-dashed border-2 rounded-lg flex flex-col items-center justify-center"
                >
                  <input {...getInputProps()} />
                  <p>Drag & drop your file here, or click to select a file</p>
                  {filePreview && <p>File selected: {filePreview}</p>}
                </div>
              )}

              {/* Description input */}
              {modalContent === "description" && (
                <Textarea label="Description" placeholder="Enter description" />
              )}
            </ModalBody>
            <ModalFooter>
              <Button color="danger" variant="light" onPress={onClose}>
                Close
              </Button>
              <Button color="primary" onPress={onClose}>
                Save
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
