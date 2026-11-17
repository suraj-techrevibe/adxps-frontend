"use client";

import type { ChartData, ChartOptions } from "chart.js";
import { Line } from "react-chartjs-2";

import { baseTooltip } from "./chart-config";

const defaultOptions: ChartOptions<"line"> = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: { mode: "index", intersect: false },
  plugins: {
    legend: {
      position: "bottom",
      labels: {
        usePointStyle: true,
        boxWidth: 8,
        boxHeight: 8,
        padding: 16,
      },
    },
    tooltip: baseTooltip,
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 8 },
    },
    y: {
      beginAtZero: true,
      grid: { color: "rgba(148, 163, 184, 0.15)" },
      ticks: { precision: 0 },
    },
  },
};

type LineChartProps = {
  data: ChartData<"line">;
  options?: ChartOptions<"line">;
  className?: string;
  ariaLabel?: string;
};

export function LineChart({
  data,
  options,
  className = "h-64",
  ariaLabel = "Line chart",
}: LineChartProps) {
  return (
    <div className={className}>
      <Line
        data={data}
        options={options ?? defaultOptions}
        role="img"
        aria-label={ariaLabel}
      />
    </div>
  );
}
