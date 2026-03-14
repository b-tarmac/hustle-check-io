"use client";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChartContainer } from "./chart-container";
import type { ChartDataPoint } from "@/lib/simulations/types";

interface ResultsChartProps {
  data: ChartDataPoint[];
  type: "area" | "line" | "bar" | "stackedBar" | "waterfall" | "funnel";
}

function getDataKeys(data: ChartDataPoint[]): string[] {
  if (data.length === 0) return [];
  const first = data[0];
  const keys = Object.keys(first).filter(
    (k) => k !== "month" && k !== "label" && k !== "stage"
  );
  return keys;
}

export function ResultsChart({ data, type }: ResultsChartProps) {
  const keys = getDataKeys(data);

  if (data.length === 0) {
    return (
      <ChartContainer>
        <div className="flex h-[200px] items-center justify-center text-slate-500">
          No data
        </div>
      </ChartContainer>
    );
  }

  const xKey = "month" in data[0] ? "month" : "stage" in data[0] ? "stage" : "label";

  const commonProps = {
    data,
    margin: { top: 10, right: 10, left: 0, bottom: 0 },
  };

  if (type === "area") {
    return (
      <ChartContainer>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200" />
            <XAxis dataKey={xKey} tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${v}`} />
            <Tooltip formatter={(v) => (v != null ? `$${Number(v).toLocaleString()}` : "")} />
            {keys.map((key, i) => (
              <Area
                key={key}
                type="monotone"
                dataKey={key}
                stroke={i === 0 ? "hsl(var(--primary))" : "hsl(var(--destructive))"}
                fill={i === 0 ? "hsl(var(--primary) / 0.2)" : "hsl(var(--destructive) / 0.2)"}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>
    );
  }

  if (type === "line") {
    return (
      <ChartContainer>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200" />
            <XAxis dataKey={xKey} tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            {keys.map((key) => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </ChartContainer>
    );
  }

  return (
    <ChartContainer>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart {...commonProps}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200" />
          <XAxis dataKey={xKey} tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          {keys.map((key, i) => (
            <Bar
              key={key}
              dataKey={key}
              fill={i === 0 ? "hsl(var(--primary))" : "hsl(var(--muted-foreground) / 0.5)"}
              radius={[4, 4, 0, 0]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
