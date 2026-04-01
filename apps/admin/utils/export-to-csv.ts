export function exportToCSV(
  data: Array<Record<string, any>>,
  filename: string = "export.csv"
) {
  if (!data || data.length === 0) {
    console.warn("No data to export");
    return;
  }

  // Get all unique keys from data
  const headers = Array.from(
    new Set(data.flatMap((obj) => Object.keys(obj)))
  );

  // Create CSV header
  const csvHeader = headers.map((header) => `"${header}"`).join(",");

  // Create CSV rows
  const csvRows = data.map((row) =>
    headers
      .map((header) => {
        const value = row[header];
        // Handle nested objects and arrays
        let formatted = value;
        if (value === null || value === undefined) {
          formatted = "";
        } else if (typeof value === "object") {
          formatted = JSON.stringify(value);
        } else {
          formatted = String(value);
        }
        // Escape quotes and wrap in quotes
        return `"${formatted.replace(/"/g, '""')}"`;
      })
      .join(",")
  );

  // Combine header and rows
  const csv = [csvHeader, ...csvRows].join("\n");

  // Create blob and download
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);

  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
