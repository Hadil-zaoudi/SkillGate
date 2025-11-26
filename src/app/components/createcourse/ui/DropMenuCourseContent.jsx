import { DropdownMenu, DropdownItem } from "@nextui-org/react";

export default function DropMenuCourseContent({ setModalContent, onOpen }) {
  // Handle dropdown item click
  const handleDropdownItemClick = (content) => {
    setModalContent(content);
    onOpen();
  };

  return (
    <>
      <DropdownMenu
        aria-label="Actions"
        color="success"
        variant="flat"
        className="min-w-[10rem]"
      >
        <DropdownItem
          key="video"
          onPress={() => handleDropdownItemClick("video")}
        >
          Video upload
        </DropdownItem>
        <DropdownItem
          key="file"
          onPress={() => handleDropdownItemClick("file")}
        >
          Attach file
        </DropdownItem>
        <DropdownItem
          key="description"
          onPress={() => handleDropdownItemClick("description")}
        >
          Description
        </DropdownItem>
      </DropdownMenu>
    </>
  );
}
