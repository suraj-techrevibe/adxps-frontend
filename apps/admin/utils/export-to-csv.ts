const BOOKING_FIELD_MAP: Record<string, string> = {
  "customer.name": "Name",
  "customer.email": "Email",
  "customer.phone": "Phone",
  referenceNumber: "Reference Number",
  "payment.method": "Payment Method",
  "payment.status": "Payment Status",
  totalAmount: "Total Amount",
  netAmount: "Net Amount After Charges",
  stripeProcessingFee: "Stripe Processing Fee",
  gstAmount: "GST",
  platformFeePercent: "Platform Fee Percent",
  platformFeeAmount: "Platform Fee",
  "tickets.0.variant": "Ticket Type",
  "tickets.0.status": "Ticket Status",
  createdAt: "Booked At",
};

function flattenObject(
  obj: Record<string, any>,
  prefix: string = ""
): Record<string, any> {
  return Object.keys(obj).reduce((acc, key) => {
    if (key === "__proto__" || key === "[[Prototype]]") return acc;

    const fullKey = prefix ? `${prefix}.${key}` : key;
    const value = obj[key];

    if (value === null || value === undefined) {
      acc[fullKey] = "";
    } else if (Array.isArray(value)) {
      value.forEach((item, index) => {
        if (item !== null && typeof item === "object") {
          Object.assign(acc, flattenObject(item, `${fullKey}.${index}`));
        } else {
          acc[`${fullKey}.${index}`] = item;
        }
      });
    } else if (typeof value === "object") {
      Object.assign(acc, flattenObject(value, fullKey));
    } else {
      acc[fullKey] = value;
    }

    return acc;
  }, {} as Record<string, unknown>);
}

function formatValue(key: string, value: unknown): string {
  if (value === null || value === undefined || value === "") return "";

  // Format date fields
  if (key === "createdAt" && (typeof value === "string" || typeof value === "number" || value instanceof Date)) {
    return new Date(value).toLocaleString();
  }

  return String(value);
}

export function exportBookingsToCSV(
  data: Array<Record<string, unknown>>,
  filename: string = "bookings.csv"
) {
  if (!data || data.length === 0) {
    console.warn("No data to export");
    return;
  }

  const fieldKeys = Object.keys(BOOKING_FIELD_MAP);
  const fieldLabels = Object.values(BOOKING_FIELD_MAP);

  const csvHeader = fieldLabels.map((label) => `"${label}"`).join(",");

  const csvRows = data.map((row) => {
    const flat = flattenObject(row);
    return fieldKeys
      .map((key) => {
        const formatted = formatValue(key, flat[key]);
        return `"${formatted.replace(/"/g, '""')}"`;
      })
      .join(",");
  });

  const csv = [csvHeader, ...csvRows].join("\n");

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
