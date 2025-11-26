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

import { Progress } from "@nextui-org/react";
import React, { useState } from "react";
import Quiz1 from "./ui/Quiz1";
import Quiz2 from "./ui/Quiz2";
import Quiz3 from "./ui/Quiz3";
import DoneQuiz from "./ui/DoneQuiz";

export default function Quiz() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [value, setValue] = useState(1);

  return (
    <>
      <Button
        size="sm"
        className="text-[#00977D] bg-[#E8FAF5]"
        onPress={onOpen}
      >
        Create Quiz
      </Button>
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        scrollBehavior="inside"
        className="px-12 py-4 shadow-md"
        size="5xl"
        radius="sm"
        backdrop="opaque"
        motionProps={{
          variants: {
            enter: {
              y: 0,
              opacity: 1,
              transition: {
                duration: 0.3,
                ease: "easeOut",
              },
            },
            exit: {
              y: -20,
              opacity: 0,
              transition: {
                duration: 0.2,
                ease: "easeIn",
              },
            },
          },
        }}
      >
        <ModalContent>
          {(onClose) => (
            <>
              {value !== 4 && (
                <ModalHeader className="flex flex-col text-3xl gap-1">
                  Create Quiz
                  <Progress
                    aria-label="Downloading..."
                    className="max-w-2xl"
                    color="success"
                    size="sm"
                    label={"Step " + value + "/3"}
                    value={Math.ceil(value * 33.33 + 1)}
                  />
                </ModalHeader>
              )}
              <ModalBody className="flex flex-col   px-12">
                {value === 1 && <Quiz1 value={value} setValue={setValue} />}
                {value === 2 && <Quiz2 value={value} setValue={setValue} />}
                {value === 3 && <Quiz3 value={value} setValue={setValue} />}
                {value === 4 && (
                  <DoneQuiz onClose={onClose} setValue={setValue} />
                )}
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
