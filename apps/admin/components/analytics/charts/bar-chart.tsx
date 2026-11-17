"use client";

import type { ChartData, ChartOptions } from "chart.js";
import { Bar } from "react-chartjs-2";

import { baseTooltip } from "./chart-config";

const defaultOptions: ChartOptions<"bar"> = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: { mode: "index", intersect: false },
  plugins: {
    legend: { display: false },
    tooltip: baseTooltip,
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 10 },
    },
    y: {
      beginAtZero: true,
      grid: { color: "rgba(148, 163, 184, 0.15)" },
      ticks: { precision: 0 },
    },
  },
};

type BarChartProps = {
  data: ChartData<"bar">;
  options?: ChartOptions<"bar">;
  className?: string;
  ariaLabel?: string;
};

export function BarChart({
  data,
  options,
  className = "h-64",
  ariaLabel = "Bar chart",
}: BarChartProps) {
  return (
    <div className={className}>
      <Bar
        data={data}
        options={options ?? defaultOptions}
        role="img"
        aria-label={ariaLabel}
      />
    </div>
  );
}
