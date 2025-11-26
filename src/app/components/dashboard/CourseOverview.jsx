"use client";
import { Select, SelectItem } from "@nextui-org/react";
import {
  LineChart,
  markElementClasses,
  lineElementClasses,
  areaElementClasses,
} from "@mui/x-charts/LineChart";

const uData = [4000, 3000, 2000, 2780, 1890, 2390, 3490];
const pData = [2400, 1398, 9800, 3908, 4800, 3800, 4300];
const xLabels = [
  "Page A",
  "Page B",
  "Page C",
  "Page D",
  "Page E",
  "Page F",
  "Page G",
];

export default function CourseOverview() {
  return (
    <div className="flex  flex-col  md:mx-20 md:-mt-32 sm:-mt-0  max-w-fit gap-4 rounded-2xl bg-white    p-4">
      <div className="flex flex-row items-center justify-between px-6">
        <h1 className="text-2xl font-bold">Course Overview</h1>
        <Select
          className=" max-w-[130px] bg-white  shadow-none "
          defaultSelectedKeys={["Month"]}
          size="lg"
          classNames={{
            trigger:
              "border-0 bg-white shadow-none text-[#00977D] font-bold gap-1 px-4",
          }}
        >
          <SelectItem key={"Month"}>This Month</SelectItem>
          <SelectItem> This Year</SelectItem>
        </Select>
      </div>
      <hr />
      <LineChart
        width={580}
        height={350}
        slotProps={{
          legend: {
            direction: "column",
            position: { vertical: "top", horizontal: "right" },
          },
        }}
        sx={{
          [`& .${markElementClasses.root}`]: {
            display: "none",
          },
          [`& .${lineElementClasses.root}`]: {
            strokeWidth: 4,
          },
          [`& .${areaElementClasses.root}`]: {
            fill: "url(#GlobalGradient2)",
          },
        }}
        series={[
          {
            data: pData,
            label: "Course visit",
            color: "#564FFD",
            area: true,
          },
          { data: uData, label: "Course sale ", color: "#FF6636" },
        ]}
        xAxis={[
          {
            scaleType: "point",
            data: xLabels,
            disableLine: true,
            disableTicks: true,
          },
        ]}
        yAxis={[
          {
            scaleType: "linear",
            disableLine: true,
            disableTicks: true,
          },
        ]}
      >
        <defs>
          <linearGradient
            id="GlobalGradient2"
            x1="0%"
            y1="100%"
            x2="0%"
            y2="0%"
          >
            <stop offset="0" stopColor="#564FFD" stopOpacity="0" />
            <stop offset="1" stopColor="#564FFD" stopOpacity="0.3" />
          </linearGradient>
        </defs>
      </LineChart>
    </div>
  );
}
