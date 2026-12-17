import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 18000 },
  { month: "Mar", revenue: 15000 },
  { month: "Apr", revenue: 25000 },
  { month: "May", revenue: 22000 },
  { month: "Jun", revenue: 32000 },
  { month: "Jul", revenue: 28000 },
  { month: "Aug", revenue: 40000 },
  { month: "Sep", revenue: 35000 },
  { month: "Oct", revenue: 48000 },
  { month: "Nov", revenue: 43000 },
  { month: "Dec", revenue: 55000 }
];

function RevenueChart() {
  return (
    <div className="chart-card">
      <h3>Revenue Overview</h3>
      <p>Monthly revenue performance</p>

      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#6366f1"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default RevenueChart;