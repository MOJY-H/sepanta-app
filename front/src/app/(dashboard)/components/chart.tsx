"use client"
import { CartesianGrid, Line, LineChart, XAxis , YAxis} from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

export const description = "A line chart"

const chartData = [
  { month: "0", desktop: 54 },
  { month: "10", desktop: 54 },
  { month: "20", desktop: 57 },
  { month: "30", desktop: 59.5 },
  { month: "40", desktop: 62.5 },
  { month: "50", desktop: 65.3 },
  { month: "60", desktop: 66.8 },
  { month: "70", desktop: 68 },
  { month: "80", desktop: 69 },
  { month: "90", desktop: 70 },
]

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "pink",
  },
} satisfies ChartConfig

export function ChartLineDefault() {
  return (
        <ChartContainer className="h-100" config={chartConfig}>
            <LineChart
                accessibilityLayer
                data={chartData}
                margin={{
                left: 12,
                right: 12,
                }}
            >
                <CartesianGrid vertical={false} />
                <CartesianGrid horizontal={false} />
                <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 3)}
                />
                <YAxis 
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                />
                <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
                />
                <Line
                dataKey="desktop"
                type="natural"
                stroke="var(--color-desktop)"
                strokeWidth={2}
                dot={false}
                />
            </LineChart>
        </ChartContainer>
  )
}
