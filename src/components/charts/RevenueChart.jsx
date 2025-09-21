import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", current: 12000, previous: 15000 },
  { name: "Feb", current: 18000, previous: 17000 },
  { name: "Mar", current: 14000, previous: 19000 },
  { name: "Apr", current: 20000, previous: 16000 },
  { name: "May", current: 22000, previous: 21000 },
  { name: "Jun", current: 28000, previous: 23000 },
];

export default function RevenueChart() {
  return (
    <div style={{ background: "#1e293b", padding: "20px", borderRadius: "10px", height: "300px" }}>
      <h3 style={{ color: "white", marginBottom: "10px" }}>Revenue</h3>
      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="name" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="current" stroke="#38bdf8" strokeWidth={2} />
          <Line type="monotone" dataKey="previous" stroke="#a78bfa" strokeWidth={2} strokeDasharray="5 5" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
