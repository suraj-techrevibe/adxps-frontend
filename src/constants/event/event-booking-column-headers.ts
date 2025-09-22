const eventBookingColumnHeaders = {
  id: "S.N",
  referenceNumber: "Booking Id",
  eventId: "Event Id",
  customer: "Customer",
  currency: "Currency",
  totalAmount: "Total Amount",
  tickets: "Total Tickets",
  payment_method: "Payment Method",
  payment_status: "Payment Status",
  stripeSessionId: "Stripe Session Id",
  paymentIntentId: "Stripe Payment Intent Id",
  expiredAt: "Expired At",
  createdAt: "Created At",
  updatedAt: "Last Updated",
};

export const eventBookingColumnHeaderrMaps = new Map(
  Object.entries(eventBookingColumnHeaders)
);
