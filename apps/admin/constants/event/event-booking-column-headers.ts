const eventBookingColumnHeaders = {
  id: "S.N",
  referenceNumber: "Booking Id",
  eventId: "Event Id",
  customer_name: "Customer Name",
  customer_email: "Customer Email",
  customer_phone: "Customer Phone",
  currency: "Currency",
  totalAmount: "Total Amount",
  netAmount: "Net Amount After Charges",
  isFree: "Type",
  tickets: "Total Tickets",
  payment_method: "Payment Method",
  payment_status: "Payment Status",
  stripeSessionId: "Stripe Session Id",
  paymentIntentId: "Stripe Payment Intent Id",
  expiredAt: "Expired At",
  createdAt: "Created At",
  updatedAt: "Last Updated",
};

export const eventBookingColumnHeaderMaps = new Map(
  Object.entries(eventBookingColumnHeaders),
);
