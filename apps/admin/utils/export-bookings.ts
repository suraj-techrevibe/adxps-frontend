import { EventBooking } from "@workspace/types/event";

export function exportBookingsToExcel(
  bookings: EventBooking[],
  eventTitle?: string
) {
  if (!bookings || bookings.length === 0) {
    console.warn("No bookings to export");
    return;
  }

  // Map bookings to flat structure for Excel
  const data = bookings.map((booking) => ({
    "Reference #": booking.referenceNumber,
    "Event ID": booking.eventId,
    "Customer Name": booking.customer?.name || "",
    "Email": booking.customer?.email || "",
    "Phone": booking.customer?.phone || "",
    "Tickets": booking.tickets?.length || 0,
    "Total Amount": booking.totalAmount,
    "Payment Method": booking.payment?.method || "",
    "Payment Status": booking.payment?.status || "",
    "Created At": new Date(booking.createdAt).toLocaleString(),
    "Admin Booking": booking.isAdminBooking ? "Yes" : "No",
  }));

  if (data.length === 0) {
    return;
  }

  // Convert to CSV
  const headers = Object.keys(data[0]!) as Array<keyof (typeof data)[0]>;
  const csv = [
    headers.join(","),
    ...data.map((row) =>
      headers
        .map((header) => {
          const value = row[header as keyof typeof row];
          // Escape quotes and wrap in quotes if contains comma
          const stringValue = String(value);
          return stringValue.includes(",") || stringValue.includes('"')
            ? `"${stringValue.replace(/"/g, '""')}"`
            : stringValue;
        })
        .join(",")
    ),
  ].join("\n");

  // Create Blob and download
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);

  const filename = eventTitle
    ? `bookings-${eventTitle}-${new Date().toISOString().split("T")[0]}.csv`
    : `bookings-${new Date().toISOString().split("T")[0]}.csv`;

  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  link.style.visibility = "hidden";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}
