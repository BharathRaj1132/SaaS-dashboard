import React from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const DATA = [
  { name: "Direct", value: 300.56 },
  { name: "Affiliate", value: 135.18 },
  { name: "Sponsored", value: 154.02 },
  { name: "E-mail", value: 48.96 },
];

const COLORS = ["#38bdf8", "#22c55e", "#f59e0b", "#8b5cf6"];

export default function DonutChart() {
  const total = DATA.reduce((s, d) => s + d.value, 0);

  return (
    <div className="card donut-card" role="region" aria-label="Total sales donut chart">
      <h3 style={{ marginTop: 0 }}>Total Sales</h3>

      <div style={{ position: "relative", width: "100%", height: 240 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={DATA}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={100}
              paddingAngle={2}
              startAngle={90}
              endAngle={-270}
              labelLine={false}
            >
              {DATA.map((entry, idx) => (
                <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
              ))}
            </Pie>

            <Tooltip
              formatter={(value) =>
                `$${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
              }
              wrapperStyle={{ background: "#0b1220", borderRadius: 8 }}
            />

            <Legend
              verticalAlign="bottom"
              height={36}
              wrapperStyle={{ color: "#94a3b8", fontSize: 12 }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Center label (donut value) */}
        <div className="donut-center" aria-hidden>
          <div className="donut-total">
            {`$${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          </div>
          <div className="donut-sub">Total</div>
        </div>
      </div>
    </div>
  );
}
