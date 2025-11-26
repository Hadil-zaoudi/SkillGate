"use client";
import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import axios from "axios";
import { useEffect } from "react";



const data = [
  { month: "Jan", hours: 5 },
  { month: "Feb", hours: 20 },
  { month: "Mar", hours: 50 },
  { month: "Apr", hours: 80 },
  { month: "May", hours: 120 },
  { month: "Jun", hours: 150 },
  { month: "Jul", hours: 175 },
  { month: "Aug", hours: 90 },
  { month: "Sep", hours: 130 },
  { month: "Oct", hours: 60 },
  { month: "Nov", hours: 40 },
  { month: "Dec", hours: 200 },
];

const MyBarChart = () => {
  const [month,setMonth] = useState("")
  const [totalHours,settotalHours] = useState()

  // const user_id = 1
  // useEffect(() => {
  //   const fetchData = async () => {
  //       try {
  //           const res = await axios.get(`https://knowlo.onrender.com/apprenant/${user_id}/overview`);
  //           setMonth(res.data.month)
  //           set
            

  //       } catch (error) {
  //           console.error('Error fetching clients data:', error);
  //       }
  //   };})

    // fetchData();
  return (
    <div style={{ width: "100%", minHeight: "250px" }}>
      <ResponsiveContainer width="100%" minHeight={250}>
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid
          stroke="#fffffff"
          />
          <XAxis dataKey="month" 
           stroke="#00977D" 
           style={{ fontSize: 12 }} />
          <YAxis
            tickFormatter={(value) => `${value}hr`}
            stroke="#00977D" 
            style={{ fontSize: 12 }} 
            domain={[0, 200]} 
            ticks={[5, 20, 50, 100, 150, 200]} 
          />
          <Tooltip />
          <Bar dataKey="hours" fill="#00977D" radius={[5, 5, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MyBarChart;
