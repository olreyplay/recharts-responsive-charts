import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { month: "January", revenue: 2400 },
  { month: "February", revenue: 3200 },
  { month: "March", revenue: 2800 },
  { month: "April", revenue: 4100 },
  { month: "May", revenue: 3700 },
];

export default function App() {
  return (
    <div style={{ padding: 20, fontFamily: "system-ui, sans-serif" }}>
      <h2 style={{ marginTop: 0 }}>Responsive Line Chart</h2>
      <p style={{ marginTop: 0, opacity: 0.8 }}>
        Resize the window — the chart will automatically adapt to its container.
      </p>

      {/* The parent MUST have a height for ResponsiveContainer to work */}
      <div
        style={{
          width: "100%",
          maxWidth: 900,
          height: 320,
          border: "1px solid #e5e7eb",
          borderRadius: 12,
          padding: 12,
        }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 10, right: 20, left: 10, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" />

            {/* Mobile-friendly: shorten long month names */}
            <XAxis
              dataKey="month"
              tickFormatter={(v) => v.slice(0, 3)} // Jan, Feb, Mar...
            />

            <YAxis tickFormatter={(v) => `$${v / 1000}k`} />
            <Tooltip
              formatter={(value) => [
                `$${Number(value).toLocaleString()}`,
                "Revenue",
              ]}
            />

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
    </div>
  );
}
