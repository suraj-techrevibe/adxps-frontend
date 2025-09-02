export enum EventCategoryEnum {
  Music = "Music",
  Sports = "Sports",
  Food = "Food",
  Arts = "Art",
  Business = "Business",
  Community = "Community",
  Health = "Health",
  Tech = "Tech",
  Other = "Other",
}

export type EventVenue = {
  name: string;
  address: string;
  city: string;
  country: string;
  coordinates: {
    lat: number;
    lng: number;
  } | null;
};

export type EventSchedule = {
  start: {
    date: string;
    time: string;
  };
  end: {
    date: string;
    time: string;
  };
  timezone: string;
  entry: string;
};

export type EventTicket = {
  variant: string;
  price: number;
  currency: string;
  quantity: number;
  sold: number;
};

export type EventOrganizer = {
  name: string;
  email: string;
};

export type EventInfo = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: EventCategoryEnum;
  cover: string;
  venue: EventVenue;
  schedule: EventSchedule;
  tickets: EventTicket[];
  organizer: EventOrganizer;
  refundPolicy: string;
  minimumAge: number | null;
  isTransferable: boolean;
  tags: string[];
  isHidden: boolean;
  createdAt: string;
  updatedAt: string;
};

export type EventCreatePayload = {
  title: string;
  description: string;
  category: string;
  cover: string;
  venue: EventVenue;
  schedule: EventSchedule;
  tickets: Omit<EventTicket, "sold">[];
  organizer: EventOrganizer;
  refundPolicy: string;
  minimumAge?: number;
  isTransferable: boolean;
  tags: string[];
};

export type EventUpdatePayload = {
  id: string;
  body: EventCreatePayload;
};

export type EventChangeStatusPayload = {
  id: string;
  body: {
    isHidden: boolean;
  };
};
