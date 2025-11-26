"use client";

import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
  Badge,
} from "@nextui-org/react";
import { useState } from "react";
import { useDropzone } from "react-dropzone";

export function AttachFileButton({
  title = "Attach File",
  description = "Drag & drop your files here, or click to select files",
  supportedFormats = "*",
  onFileUpload,
  className,
  id,
}) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [filePreviews, setFilePreviews] = useState([]);

  const MAX_FILES = 5; // Limit the number of files

  const onDrop = (acceptedFiles) => {
    const newFiles = [...uploadedFiles, ...acceptedFiles].slice(0, MAX_FILES); // Enforce max files
    const newPreviews = newFiles.map((file) => URL.createObjectURL(file));

    setUploadedFiles(newFiles);
    setFilePreviews(newPreviews);

    if (onFileUpload) onFileUpload(newFiles); // Pass files to the parent
    onOpenChange(false); // Close the modal after uploading
  };

  const handleDelete = (index) => {
    const newFiles = uploadedFiles.filter((_, i) => i !== index);
    const newPreviews = newFiles.map((file) => URL.createObjectURL(file));

    setUploadedFiles(newFiles);
    setFilePreviews(newPreviews);

    if (onFileUpload) onFileUpload(newFiles); // Pass updated files to the parent
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: supportedFormats,
    multiple: true,
  });

  return (
    <div>
      {className ? (
        <Button size="sm" onPress={onOpen} className={className}>
          Attach File
        </Button>
      ) : (
        <button id={id} onClick={onOpen}>
          Attach File
        </button>
      )}
      {/* Modal */}
      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>{title}</ModalHeader>
              <ModalBody>
                <div
                  {...getRootProps()}
                  className={`p-6 border-dashed border-2 rounded-lg ${
                    isDragActive ? "border-blue-500" : "border-gray-300"
                  } flex flex-col items-center justify-center`}
                >
                  <input {...getInputProps()} />
                  {isDragActive ? (
                    <p className="text-blue-500">Drop your files here...</p>
                  ) : (
                    <p>{description}</p>
                  )}
                  <p className="text-sm text-gray-500">
                    Supported formats: <b>{supportedFormats}</b>
                  </p>
                  <p className="text-sm text-gray-500">
                    Max files: <b>{MAX_FILES}</b>
                  </p>
                </div>
                {filePreviews.length > 0 && (
                  <div className="mt-4">
                    <p className="text-sm text-gray-500">File Previews:</p>
                    <div className="grid grid-cols-2 mb-2 gap-4">
                      {filePreviews.map((preview, index) => (
                        <Badge
                          key={index}
                          color="danger"
                          content="x"
                          onClick={() => handleDelete(index)}
                          className="flex"
                        >
                          <img
                            src={preview}
                            alt={`File Preview ${index}`}
                            className="  max-h-24 object-right object-contain rounded shadow"
                          />
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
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
