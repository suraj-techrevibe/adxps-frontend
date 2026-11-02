export type OrganiserEvent = {
  id: string;
  title: string;
  category: string;
  venue: string;
  city: string;
  date: string;
  status: "published" | "draft" | "cancelled";
  ticketsSold: number;
  capacity: number;
  revenue: number;
  currency: string;
};

export type OrganiserBooking = {
  id: string;
  referenceNumber: string;
  eventTitle: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  tickets: number;
  totalAmount: number;
  currency: string;
  paymentStatus: "paid" | "pending" | "failed" | "refunded";
  paymentMethod: string;
  bookedAt: string;
};

export const DUMMY_EVENTS: OrganiserEvent[] = [
  {
    id: "1",
    title: "Sydney Tech Summit 2025",
    category: "Technology",
    venue: "ICC Sydney",
    city: "Sydney",
    date: "2025-08-15T09:00:00",
    status: "published",
    ticketsSold: 312,
    capacity: 500,
    revenue: 46800,
    currency: "AUD",
  },
  {
    id: "2",
    title: "Melbourne Food & Wine Festival",
    category: "Food & Drink",
    venue: "Royal Exhibition Building",
    city: "Melbourne",
    date: "2025-09-05T11:00:00",
    status: "published",
    ticketsSold: 145,
    capacity: 300,
    revenue: 7250,
    currency: "AUD",
  },
  {
    id: "3",
    title: "Brisbane Music Nights",
    category: "Music",
    venue: "Brisbane Convention Centre",
    city: "Brisbane",
    date: "2025-07-22T18:00:00",
    status: "published",
    ticketsSold: 88,
    capacity: 200,
    revenue: 3520,
    currency: "AUD",
  },
  {
    id: "4",
    title: "NSW Business Networking Evening",
    category: "Business",
    venue: "Sydney Harbour Hotel",
    city: "Sydney",
    date: "2025-10-10T17:30:00",
    status: "draft",
    ticketsSold: 0,
    capacity: 150,
    revenue: 0,
    currency: "AUD",
  },
  {
    id: "5",
    title: "Gold Coast Wellness Retreat",
    category: "Health & Wellness",
    venue: "QT Gold Coast",
    city: "Gold Coast",
    date: "2025-11-01T08:00:00",
    status: "draft",
    ticketsSold: 0,
    capacity: 80,
    revenue: 0,
    currency: "AUD",
  },
];

export const DUMMY_BOOKINGS: OrganiserBooking[] = [
  {
    id: "b1",
    referenceNumber: "BK-00124",
    eventTitle: "Sydney Tech Summit 2025",
    customerName: "James Harrington",
    customerEmail: "james.h@email.com",
    customerPhone: "+61 412 345 678",
    tickets: 2,
    totalAmount: 300,
    currency: "AUD",
    paymentStatus: "paid",
    paymentMethod: "Credit Card",
    bookedAt: "2025-06-10T14:22:00",
  },
  {
    id: "b2",
    referenceNumber: "BK-00125",
    eventTitle: "Sydney Tech Summit 2025",
    customerName: "Priya Sharma",
    customerEmail: "priya.s@email.com",
    customerPhone: "+61 423 456 789",
    tickets: 1,
    totalAmount: 150,
    currency: "AUD",
    paymentStatus: "paid",
    paymentMethod: "PayPal",
    bookedAt: "2025-06-11T09:10:00",
  },
  {
    id: "b3",
    referenceNumber: "BK-00126",
    eventTitle: "Melbourne Food & Wine Festival",
    customerName: "Oliver Nguyen",
    customerEmail: "oliver.n@email.com",
    customerPhone: "+61 434 567 890",
    tickets: 3,
    totalAmount: 150,
    currency: "AUD",
    paymentStatus: "paid",
    paymentMethod: "Credit Card",
    bookedAt: "2025-06-12T16:45:00",
  },
  {
    id: "b4",
    referenceNumber: "BK-00127",
    eventTitle: "Brisbane Music Nights",
    customerName: "Sophie Williams",
    customerEmail: "sophie.w@email.com",
    customerPhone: "+61 445 678 901",
    tickets: 2,
    totalAmount: 80,
    currency: "AUD",
    paymentStatus: "paid",
    paymentMethod: "Credit Card",
    bookedAt: "2025-06-13T11:30:00",
  },
  {
    id: "b5",
    referenceNumber: "BK-00128",
    eventTitle: "Sydney Tech Summit 2025",
    customerName: "Liam Chen",
    customerEmail: "liam.c@email.com",
    customerPhone: "+61 456 789 012",
    tickets: 1,
    totalAmount: 150,
    currency: "AUD",
    paymentStatus: "pending",
    paymentMethod: "Bank Transfer",
    bookedAt: "2025-06-14T08:00:00",
  },
  {
    id: "b6",
    referenceNumber: "BK-00129",
    eventTitle: "Melbourne Food & Wine Festival",
    customerName: "Emma Johnson",
    customerEmail: "emma.j@email.com",
    customerPhone: "+61 467 890 123",
    tickets: 2,
    totalAmount: 100,
    currency: "AUD",
    paymentStatus: "refunded",
    paymentMethod: "Credit Card",
    bookedAt: "2025-06-15T13:20:00",
  },
  {
    id: "b7",
    referenceNumber: "BK-00130",
    eventTitle: "Sydney Tech Summit 2025",
    customerName: "Noah Patel",
    customerEmail: "noah.p@email.com",
    customerPhone: "+61 478 901 234",
    tickets: 4,
    totalAmount: 600,
    currency: "AUD",
    paymentStatus: "paid",
    paymentMethod: "Credit Card",
    bookedAt: "2025-06-16T10:05:00",
  },
  {
    id: "b8",
    referenceNumber: "BK-00131",
    eventTitle: "Brisbane Music Nights",
    customerName: "Ava Thompson",
    customerEmail: "ava.t@email.com",
    customerPhone: "+61 489 012 345",
    tickets: 1,
    totalAmount: 40,
    currency: "AUD",
    paymentStatus: "failed",
    paymentMethod: "Credit Card",
    bookedAt: "2025-06-17T15:50:00",
  },
  {
    id: "b9",
    referenceNumber: "BK-00132",
    eventTitle: "Sydney Tech Summit 2025",
    customerName: "Mason Lee",
    customerEmail: "mason.l@email.com",
    customerPhone: "+61 490 123 456",
    tickets: 2,
    totalAmount: 300,
    currency: "AUD",
    paymentStatus: "paid",
    paymentMethod: "PayPal",
    bookedAt: "2025-06-18T12:15:00",
  },
  {
    id: "b10",
    referenceNumber: "BK-00133",
    eventTitle: "Melbourne Food & Wine Festival",
    customerName: "Isabella Davis",
    customerEmail: "isabella.d@email.com",
    customerPhone: "+61 401 234 567",
    tickets: 2,
    totalAmount: 100,
    currency: "AUD",
    paymentStatus: "paid",
    paymentMethod: "Credit Card",
    bookedAt: "2025-06-19T09:40:00",
  },
];

export const DUMMY_STATS = {
  totalEvents: 5,
  publishedEvents: 3,
  totalBookings: 545,
  totalRevenue: 57570,
  currency: "AUD",
  upcomingEvents: 5,
  recentBookings: DUMMY_BOOKINGS.slice(0, 5),
};
