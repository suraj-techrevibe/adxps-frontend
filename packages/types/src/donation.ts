export type Donation = {
  id: string;
  amount: number;
  currency: string;
  donor: {
    name: string | null;
    email: string | null;
    phone: string | null;
  };
  eventSlug: string | null;
  eventId: string | null;
  sessionId: string | null;
  paymentIntentId: string | null;
  paymentStatus: string;
  message: string | null;
  createdAt: string;
  updatedAt: string;
};
