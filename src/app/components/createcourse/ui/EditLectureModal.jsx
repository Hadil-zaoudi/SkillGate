"use client";

import React, { useState } from "react";
import {
  Button,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@nextui-org/react";
import { Pencil } from "lucide-react";

export default function EditLectureModal({ lectureName, onSave }) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [editedName, setEditedName] = useState(lectureName);

  const handleSave = (onClose) => {
    onSave(editedName.trim());
    onClose();
  };

  return (
    <>
      {/* Edit Button */}
      <Button isIconOnly  onPress={onOpen} size="md" className="text-gray-500 bg-white">
        <Pencil size={20} />
      </Button>

      {/* Modal */}
      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>Edit Lecture</ModalHeader>
              <ModalBody>
                <Input
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  placeholder="Enter new lecture name"
                />
              </ModalBody>
              <ModalFooter>
                <Button color="danger" variant="light" onPress={onClose}>
                  Cancel
                </Button>
                <Button
                  color="success"
                  onPress={() => handleSave(onClose)}
                  disabled={!editedName.trim()}
                >
                  Save
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
