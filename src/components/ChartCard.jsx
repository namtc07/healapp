import React from "react";
import { ComposedChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import Card from "./Card";
import defaultChartData from "@/data/chartData";

const ChartCard = ({ data = defaultChartData }) => {
  return (
    <Card unstyled>
      <div className="flex h-72 items-center justify-center">
        <div className="h-full w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 8, right: 24, left: 16, bottom: 0 }}>
              <CartesianGrid stroke="#666" vertical={true} horizontal={false} />
              <XAxis
                dataKey="date"
                interval={0}
                padding={{ left: 12, right: 12 }}
                tickMargin={10}
                tick={{ fill: "var(--chart-tick)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis hide />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1E1E1E",
                  border: "1px solid #444",
                  color: "#fff",
                }}
                labelStyle={{ color: "#FFCC21" }}
              />
              <Line
                type="monotone"
                dataKey="weight"
                stroke="#FFCC21"
                strokeWidth={3}
                dot={{ fill: "#FFCC21", r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="bodyFat"
                stroke="#8FE9E1"
                strokeWidth={3}
                dot={{ fill: "#8FE9E1", r: 4 }}
                activeDot={{ r: 6 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Card>
  );
};

export default ChartCard;
