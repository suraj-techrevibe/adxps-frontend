const donationColumnHeaders = {
  id: "S.N",
  amount: "Amount",
  currency: "Currency",
  "donor.name": "Donor Name",
  "donor.email": "Donor Email",
  "donor.phone": "Donor Phone",
  eventSlug: "Event",
  paymentStatus: "Payment Status",
  paymentIntentId: "Stripe Payment ID",
  message: "Message",
  createdAt: "Donated At",
};

export const donationColumnHeaderMaps = new Map(
  Object.entries(donationColumnHeaders)
);
