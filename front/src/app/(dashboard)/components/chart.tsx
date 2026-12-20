'use client'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer,
} from "recharts";
import { mockResponse } from "@/src/app/(dashboard)/data";

export const SalesChart = () => {
  const series = mockResponse.data.salesChart.series[0]; // رامسر

  return (
    <div className="w-full h-[320px]" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={series.points} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="#444" strokeDasharray="4 4" />

          <XAxis
            dataKey="x"
            type="number"
            domain={[0, 90]}
            ticks={[0, 10, 20, 30, 40, 50, 60, 70, 80, 90]}
            stroke="#B0679B"
            strokeWidth={4}
            tick={{ fill: "#B0679B", fontSize: 12 }}
            tickLine={false}
          />

          <YAxis
            type="number"
            domain={[0, 80]}
            ticks={[0, 10, 20, 30, 40, 50, 60, 70, 80]}
            stroke="#B0679B"
            strokeWidth={4}
            tick={{ fill: "#B0679B", fontSize: 12 }}
            tickLine={false}
          />

          <Line
            type="monotone"
            dataKey="y"
            stroke="#FF8BA0"
            strokeWidth={3}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};