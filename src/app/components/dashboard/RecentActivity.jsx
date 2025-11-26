"use client";
import React from "react";
import {
  Alert,
  cn,
  Select,
  SelectItem,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from "@nextui-org/react";
import { MessageCircle, MessageCircleMore } from "lucide-react";

const columns = [
  {
    key: "notification",
    label: "NOTIFICATION",
  },
];

const rows = [
  {
    key: 1,
    title:
      "Kevin comments on your lecture “What is ux” in “2021 ui/ux design with figma”",
    description: "Just now",
  },
  {
    key: 2,
    title: "New Comment",
    description: "A new comment has been posted on your article.",
  },
  {
    key: 3,
    title:
      "Kevin comments on your lecture “What is ux” in “2021 ui/ux design with figma”",
    description: "Just now",
  },
  {
    key: 4,
    title:
      "Kevin comments on your lecture “What is ux” in “2021 ui/ux design with figma”",
    description: "Just now",
  },
  {
    key: 5,
    title:
      "Kevin comments on your lecture “What is ux” in “2021 ui/ux design with figma”",
    description: "Just now",
  },
];

export default function RecentActivity() {
  const renderCell = React.useCallback((row, columnKey) => {
    const cellValue = row[columnKey];

    switch (columnKey) {
      case "notification":
        return (
          <Alert
            description={row.description}
            title={row.title}
            icon={<MessageCircleMore />}
            classNames={{
              iconWrapper: cn("bg-[#FF6636]", "text-white"),
            }}
          />
        );

      default:
        return cellValue;
    }
  }, []);
  return (
    <div className=" flex  flex-col   max-w-xl gap-4 rounded-2xl md:mt-12   p-4">
      <div className="flex flex-row items-center justify-between px-6">
        <h1 className="text-2xl font-bold">Recent Activity</h1>
        <Select
          className=" max-w-[110px] bg-white  shadow-none "
          defaultSelectedKeys={["All"]}
          size="lg"
          classNames={{
            trigger:
              "border-0 bg-slate-50 shadow-none text-[#00977D] font-bold gap-1 px-4",
          }}
        >
          <SelectItem key={"All"}>All</SelectItem>
          <SelectItem>Unread</SelectItem>
          <SelectItem>Read</SelectItem>
        </Select>
      </div>
      <hr />

      <Table
        aria-label="notification table"
        className=" "
        classNames={{
          base: "max-h-[520px] overflow-scroll overflow-x-hidden  scrollbar-hide",
          table: "min-h-[400px]",
        }}
        removeWrapper
        hideHeader
      >
        <TableHeader columns={columns}>
          {(column) => (
            <TableColumn
              key={column.uid}
              align={column.uid === "actions" ? "center" : "start"}
            >
              {column.name}
            </TableColumn>
          )}
        </TableHeader>
        <TableBody items={rows}>
          {(item) => (
            <TableRow key={item.id}>
              {(columnKey) => (
                <TableCell>{renderCell(item, columnKey)}</TableCell>
              )}
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
