"use client";
import {
  LineChart,
  lineElementClasses,
  areaElementClasses,
  linearGradient,
  markElementClasses,
} from "@mui/x-charts/LineChart";
import DateNavigator from "./ui/DateNavigator";

const pData = [1, 2, 3, 2, 4, 6, 1];
const xLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function BasicAreaWithGradient() {
  return (
    <div className="flex flex-col justify-center items-center ">
      <div className="flex flex-row items-center justify-between px-10 w-full">
        <h1 className="text-2xl font-bold">Course Revenue</h1>
        <DateNavigator />
      </div>
      <LineChart
        xAxis={[
          {
            scaleType: "point",
            data: xLabels,
            disableLine: true,
            disableTicks: true,
          },
        ]}
        series={[
          {
            data: pData,
            area: true,
          },
        ]}
        width={500}
        height={300}
        grid={{ vertical: true, horizontal: true }}
        sx={{
          [`& .${lineElementClasses.root}`]: {
            stroke: "#0052B4",
            strokeWidth: 3,
          },
          [`& .${areaElementClasses.root}`]: {
            fill: "url(#GlobalGradient)",
          },
          [`& .${markElementClasses.root}`]: {
            fill: "#0052B4",
            stroke: "#0052B4",
            strokeWidth: 2,
          },
        }}
        yAxis={[
          {
            scaleType: "linear",
            disableLine: true,
            disableTicks: true,
          },
        ]}
      >
        <defs>
          <linearGradient id="GlobalGradient" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.5" />
            <stop offset="1" stopColor="#0052B4" stopOpacity="0.9" />
          </linearGradient>
        </defs>
      </LineChart>
    </div>
  );
}
