"use client";

import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Filler,
  Tooltip,
  Legend
);

export const MODULE_COLORS = {
  events: "#3b82f6",
  travel: "#10b981",
  consult: "#8b5cf6",
  taxation: "#f97316",
} as const;

export const MODULE_LABELS = {
  events: "Events",
  travel: "Travel",
  consult: "Consult",
  taxation: "Taxation",
} as const;

export const STATUS_COLORS: Record<string, string> = {
  PAID: "#10b981",
  PENDING: "#f59e0b",
  FAILED: "#ef4444",
  REFUNDED: "#64748b",
  NOT_REQUIRED: "#94a3b8",
  UNKNOWN: "#cbd5e1",
};

export const CHART_PALETTE = [
  "#3b82f6",
  "#10b981",
  "#8b5cf6",
  "#f97316",
  "#ec4899",
  "#14b8a6",
  "#f59e0b",
  "#6366f1",
  "#0ea5e9",
  "#ef4444",
];

export const ATTENTION_STATUSES = new Set(["PENDING", "FAILED", "REFUNDED", "UNKNOWN"]);

export const baseTooltip = {
  backgroundColor: "#0f172a",
  padding: 10,
  cornerRadius: 8,
  displayColors: true,
  boxPadding: 4,
};

export const formatCurrency = (amount?: number) =>
  new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    maximumFractionDigits: 2,
  }).format(amount ?? 0);

export const formatStatus = (value?: string) =>
  value
    ? value
        .replace(/_/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase())
    : "—";

export const formatDay = (value: string) =>
  new Intl.DateTimeFormat("en-AU", {
    month: "short",
    day: "numeric",
  }).format(new Date(`${value}T00:00:00`));

export const formatDayFromParts = (year: number, month: number, day: number) =>
  new Intl.DateTimeFormat("en-AU", {
    month: "short",
    day: "numeric",
  }).format(new Date(year, month - 1, day));

export const toDayKey = (year: number, month: number, day: number) =>
  `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

export const percentChange = (current: number, previous?: number) => {
  if (previous === undefined || previous <= 0) return null;
  return ((current - previous) / previous) * 100;
};
