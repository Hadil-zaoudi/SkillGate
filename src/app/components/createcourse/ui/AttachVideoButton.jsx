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
import { useState } from "react";
import { useDropzone } from "react-dropzone";
import Video from "next-video"; // For video previews

export default function AttachVideoButton({
    title = "Attach Video",
    description = "Drag & drop your video here, or click to select a file",
    supportedFormats = "video/mp4", // Only allow MP4 video files
    onVideoUpload,
    id,
}) {
    const { isOpen, onOpen, onOpenChange } = useDisclosure();
    const [uploadedVideo, setUploadedVideo] = useState(null); // Stores the video file
    const [videoPreview, setVideoPreview] = useState(null); // Stores the video preview URL

    const onDrop = (acceptedFiles) => {
        const file = acceptedFiles[0]; // Handle only the first file
        if (file && file.type === "video/mp4") {
            setUploadedVideo(file);
            setVideoPreview(URL.createObjectURL(file)); // Generate preview URL
            if (onVideoUpload) onVideoUpload(file); // Notify parent
            onOpenChange(false); // Close the modal
        } else {
            alert("Please upload a valid MP4 video file."); // Show error if the file isn't an MP4 video
        }
    };

    const handleDelete = () => {
        setUploadedVideo(null);
        setVideoPreview(null);
        if (onVideoUpload) onVideoUpload(null); // Notify parent about deletion
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: supportedFormats,
        multiple: false, // Allow only one video
    });

    return (
        <div className="flex justify-center">
            <Button
                size="sm"
                onPress={onOpen}
                className="text-[#00977D] bg-[#E8FAF5]"
            >
                Attach Video
            </Button>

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
                                        <p className="text-blue-500">Drop your video here...</p>
                                    ) : (
                                        <p>{description}</p>
                                    )}
                                    <p className="text-sm text-gray-500">
                                        Supported formats: <b>{supportedFormats}</b>
                                    </p>
                                </div>

                                {videoPreview && (
                                    <div className="mt-4">
                                        <p className="text-sm text-gray-500">Video Preview:</p>
                                        <div className="mb-2">
                                            <Video
                                                src={videoPreview}
                                                controls
                                                className="w-full max-h-64 rounded shadow"
                                            />
                                        </div>
                                        <Button
                                            color="danger"
                                            size="sm"
                                            onPress={handleDelete}
                                            className="mt-2"
                                        >
                                            Remove Video
                                        </Button>
                                    </div>
                                )}
                            </ModalBody>
                            <ModalFooter className="flex justify-between">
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
