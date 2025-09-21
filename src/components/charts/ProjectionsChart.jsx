import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", actual: 20 },
  { name: "Feb", actual: 28 },
  { name: "Mar", actual: 18 },
  { name: "Apr", actual: 25 },
  { name: "May", actual: 22 },
  { name: "Jun", actual: 30 },
];

export default function ProjectionsChart() {
  return (
    <div style={{ background: "#1e293b", padding: "20px", borderRadius: "10px", height: "300px" }}>
      <h3 style={{ color: "white", marginBottom: "10px" }}>Projections vs Actuals</h3>
      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="name" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip />
          <Bar dataKey="actual" fill="#38bdf8" barSize={30} radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
