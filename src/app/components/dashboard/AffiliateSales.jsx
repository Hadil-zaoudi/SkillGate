import { BarPlot, barElementClasses } from "@mui/x-charts/BarChart";
import { LinePlot, lineElementClasses } from "@mui/x-charts/LineChart";
import { ChartsXAxis } from "@mui/x-charts/ChartsXAxis";
import { ResponsiveChartContainer } from "@mui/x-charts/ResponsiveChartContainer";
import { ChartContainer } from "@mui/x-charts/ChartContainer";
import React from "react";
import { ChartsTooltip } from "@mui/x-charts/ChartsTooltip";

export default function AffiliateSales() {
  return (
    <div className="flex flex-col justify-center items-center py-6 max-h-[30rem]   border-2 rounded-2xl max-w-xl">
      <h1 className=" text-xl font-bold">Affiliate Sales Performance</h1>
      <ChartContainer
        series={[
          {
            type: "bar",
            data: [1, 2, 3, 2, 1, 2, 3],
            color: "var(--my-gradient, #1F2D97)",
            width: 0.8,
            outerRadius: 80,
            highlight: { additionalRadius: 10 },
          },
          {
            type: "line",
            data: [4, 3, 1, 3, 4, 1, 4],
            color: "#344BFD",
          },
        ]}
        sx={{
          "--my-gradient": "url(#Gradient)",
          [`& .${barElementClasses.root}`]: {
            transition: "fill 0.3s",
          },
        }}
        xAxis={[
          {
            data: ["Jan", "Fev", "Mar", "Apr", "May", "Jun", "Jul"],
            scaleType: "band",
            dataKey: "month",
            id: "x-axis-id",
            disableLine: true,
            disableTicks: true,
          },
        ]}
        width={450}
        height={300}
      >
        <BarPlot />
        <LinePlot
          sx={{
            [`& .${lineElementClasses.root}`]: {
              strokeWidth: 4,
            },
          }}
        />
        <ChartsXAxis />
        <ChartsTooltip />
        <linearGradient id="Gradient" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="1" stopColor="#97acff" />
          <stop offset="0" stopColor="#5a5b97" />
        </linearGradient>
      </ChartContainer>
      <div className=" flex flex-row gap-3 max-w-xs items-center justify-center">
        <span className=" text-3xl font-bold">30%</span>
        <p className="  w-max  ">
          Your sales performance is 30% better compare to last month
        </p>
      </div>
    </div>
  );
}
