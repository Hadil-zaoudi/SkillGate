import { Input } from "@nextui-org/react";
import Image from "next/image";
export default function SocialInput({ label, placeholder, image, formik, isInvalid, errorMessage }) {
  return (
    <Input
      label={label || "Personnel social"}
      placeholder={placeholder || "Personnel social"}
      variant="bordered"
      radius="none"
      labelPlacement="outside"
      size="lg"
      className="  "
      startContent={
        image /* || <Image src={image} alt="icon" className="w-6 h-6" /> */
      }
      {...formik}
      isInvalid={isInvalid}
      errorMessage={errorMessage}
    />
  );
}
