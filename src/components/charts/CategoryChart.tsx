"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

interface CategoryData {
  name: string;
  value: number;
  color: string;
}

export function CategoryChart({ data }: { data: CategoryData[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} innerRadius={60} strokeWidth={2}>
          {data.map((entry, i) => (
            <Cell key={i} fill={entry.color} stroke="var(--color-surface)" />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-md)",
            fontSize: "13px",
          }}
          formatter={(value: unknown) => [`${value as number}%`, ""]}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
