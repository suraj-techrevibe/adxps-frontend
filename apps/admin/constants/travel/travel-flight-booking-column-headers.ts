const travelFlightBookingColumnHeaders = {
  id: "S.N",
  referenceNumber: "Reference Number",
  firstName: "Name",
  email: "Email",
  phone: "Phone",
  workflow_status: "Status",
  payment_status: "Payment Status",
  createdAt: "Submitted At",
  updatedAt: "Last Updated",
};

export const travelFlightBookingColumnHeaderMaps = new Map(
  Object.entries(travelFlightBookingColumnHeaders)
);
