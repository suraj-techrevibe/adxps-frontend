import { EventCategoryEnum, EventInfo } from "@/types/event";

export const featuredEvents: EventInfo[] = [
  {
    id: "1540807479649",
    slug: "pushpan-pradhan-live-in-sydney-1540807479649",
    title: "Pushpan Pradhan Live in Sydney",
    description:
      "Welcome to Pushpan Pradhan Live in Sydney! Get ready for an unforgettable night filled with music and fun at The Maya Lounge. Join us for a live performance by the talented Pushpan Pradhan. It's going to be a night to remember, so make sure you don't miss out!",
    category: EventCategoryEnum.Music,
    cover:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNWTjz2ke6exn8oZU4Atjf3wB1iJXgHq0p2Fl9",
    venue: {
      name: "The Maya Lounge",
      address: "350 Pitt Street",
      city: "Sydney",
      country: "Australia",
      coordinates: null,
    },
    schedule: {
      start: "2025-08-31T08:00:00Z",
      end: "2025-08-31T12:00:00Z",
      timezone: "Australia/NSW",
      entry: "2025-08-31T07:30:00Z",
    },
    organizer: {
      name: "Nepfusion Entertainment",
      email: null,
    },
    tickets: [
      {
        type: "General Admission",
        price: 54.24,
      },
    ],
    minimumAge: 18,
    refundPolicy: {
      isRefundable: true,
      notes: "Refunds up to 7 days before event",
    },
    tags: ["Australian Events", "Pushpan Pradhan", "Sydney", "Live Music"],
    isPublished: true,
    redirectUrl:
      "https://www.eventbrite.com/e/pushpan-pradhan-live-in-sydney-tickets-1540807479649",
    createdAt: "2025-09-01T10:00:00Z",
    updatedAt: "2025-09-01T10:00:00Z",
  },
];
