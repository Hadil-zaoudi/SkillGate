"use client";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
  Input,
  Select,
  SelectItem,
} from "@nextui-org/react";
import { Copy } from "lucide-react";

export default function ModalGenerateLink() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const handleCopy = () => {
    const input = document.getElementById("input");
    if (input) {
      input.select();
      input.setSelectionRange(0, 99999); // For mobile devices
      navigator.clipboard
        .writeText(input.value)
        .then(() => {
          alert("Link copied to clipboard!");
        })
        .catch((err) => {
          console.error("Failed to copy: ", err);
        });
    }
  };

  return (
    <>
      <Button
        onPress={onOpen}
        size="lg"
        className=" text-white bg-[#2F327D] rounded-md  text-md px-7  "
      >
        Create Link
      </Button>
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        size="3xl"
        className=" p-6  py-8"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                Create a sharing affiliate link for Product Management Basic
              </ModalHeader>
              <ModalBody className="flex flex-col gap-8">
                <p>Commission : 10% per sale</p>
                <div className=" flex flex-row gap-2 items-center">
                  <Button
                    radius="none"
                    size="lg"
                    className=" text-white bg-[#2F327D]"
                  >
                    Generate Link
                  </Button>
                  <Input
                    placeholder="https://example.com/affiliate/123456"
                    value={"https://example.com/affiliate/123456"}
                    isReadOnly
                    id="input"
                    size="lg"
                    radius="none"
                    variant="bordered"
                    endContent={
                      <Button
                        radius="none"
                        size="md"
                        className=" bg-white text-[#2F327D]"
                        isIconOnly
                        onPress={handleCopy}
                      >
                        <Copy size={20} />
                      </Button>
                    }
                  />
                </div>
                <Select
                  label="Previously created links"
                  radius="none"
                  labelPlacement="outside"
                  placeholder="Select a link"
                  size="lg"
                  className=" my-4 "
                  variant="bordered"
                >
                  <SelectItem value="1">
                    https://example.com/affiliate/123456
                  </SelectItem>
                  <SelectItem value="2">
                    https://example.com/affiliate/123457
                  </SelectItem>
                  <SelectItem value="3">
                    https://example.com/affiliate/123458
                  </SelectItem>
                </Select>
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
