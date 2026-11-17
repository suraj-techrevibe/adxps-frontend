"use client";

import type { ChartData, ChartOptions } from "chart.js";
import { Doughnut } from "react-chartjs-2";

import { baseTooltip } from "./chart-config";

const defaultOptions: ChartOptions<"doughnut"> = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: "64%",
  plugins: {
    legend: {
      position: "bottom",
      labels: {
        usePointStyle: true,
        boxWidth: 8,
        boxHeight: 8,
        padding: 14,
      },
    },
    tooltip: baseTooltip,
  },
};

type DoughnutChartProps = {
  data: ChartData<"doughnut">;
  options?: ChartOptions<"doughnut">;
  className?: string;
  ariaLabel?: string;
};

export function DoughnutChart({
  data,
  options,
  className = "h-64",
  ariaLabel = "Doughnut chart",
}: DoughnutChartProps) {
  return (
    <div className={className}>
      <Doughnut
        data={data}
        options={options ?? defaultOptions}
        role="img"
        aria-label={ariaLabel}
      />
    </div>
  );
}
