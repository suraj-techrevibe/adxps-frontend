import { format } from "date-fns";
import { VisibilityState } from "@tanstack/react-table";
import { ContactSubmission } from "@workspace/types/inquiry";

interface CsvColumn {
  id: string;
  label: string;
  getValue: (row: ContactSubmission, index: number) => string;
}

const CONTACT_SUBMISSION_CSV_COLUMNS: CsvColumn[] = [
  {
    id: "id",
    label: "S.N",
    getValue: (_row, index) => String(index + 1).padStart(2, "0"),
  },
  {
    id: "module",
    label: "Module",
    getValue: (row) => row.module ?? "",
  },
  {
    id: "firstName",
    label: "Name",
    getValue: (row) => `${row.firstName ?? ""} ${row.lastName ?? ""}`.trim(),
  },
  {
    id: "email",
    label: "Email",
    getValue: (row) => row.email ?? "",
  },
  {
    id: "phone",
    label: "Phone",
    getValue: (row) => row.phone ?? "",
  },
  {
    id: "purpose",
    label: "Purpose",
    getValue: (row) => row.purpose ?? "",
  },
  {
    id: "workflow_status",
    label: "Status",
    getValue: (row) => row.workflow?.status ?? "",
  },
  {
    id: "createdAt",
    label: "Submitted At",
    getValue: (row) => {
      if (!row.createdAt) return "";
      const date = new Date(row.createdAt);
      return Number.isNaN(date.getTime()) ? "" : format(date, "PPp");
    },
  },
];

function sanitizeCsvCell(rawValue: string): string {
  const neutralized = /^[=+\-@\t\r]/.test(rawValue)
    ? `'${rawValue}`
    : rawValue;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export function buildContactSubmissionsCsv(
  rows: ContactSubmission[],
  columnVisibility: VisibilityState = {},
): string {
  const visibleColumns = CONTACT_SUBMISSION_CSV_COLUMNS.filter(
    (col) => columnVisibility[col.id] !== false,
  );

  const headerLine = visibleColumns
    .map((col) => sanitizeCsvCell(col.label))
    .join(",");

  const dataLines = rows.map((row, index) =>
    visibleColumns
      .map((col) => sanitizeCsvCell(col.getValue(row, index)))
      .join(","),
  );

  return `\uFEFF${[headerLine, ...dataLines].join("\r\n")}`;
}

export function exportContactSubmissionsToCSV(
  rows: ContactSubmission[],
  options: {
    filename?: string;
    columnVisibility?: VisibilityState;
  } = {},
): void {
  if (rows.length === 0) return;

  const csv = buildContactSubmissionsCsv(rows, options.columnVisibility);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute(
    "download",
    options.filename ??
      `contact-submissions-${new Date().toISOString().slice(0, 10)}.csv`,
  );
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
