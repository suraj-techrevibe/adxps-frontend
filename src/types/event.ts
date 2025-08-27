export enum EventCategoryEnum {
  Music = "Music",
  Sports = "Sports",
  Food = "Food",
  Business = "Business",
  Arts = "Art",
  Community = "Community",
  Health = "Health",
  Tech = "Tech",
}

export type EventInfo = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: EventCategoryEnum;
  cover: string;
  venue: {
    name: string;
    address: string;
    city: string;
    country: string;
    coordinates: {
      lat: number;
      lng: number;
    } | null;
  };
  schedule: {
    start: string;
    end: string;
    timezone: string;
    entry: string;
  };
  tickets: {
    type: string;
    price: number;
    // currency: string;
    // quantity: number;
    // sold: number;
  }[];
  organizer: {
    name: string;
    email: string | null;
    // phone: string | null;
  };
  refundPolicy: {
    isRefundable: boolean;
    // refundUntil: string;
    notes: string;
  };
  minimumAge: number;
  tags: string[];
  isPublished: boolean;
  redirectUrl: string;
  createdAt: string;
  updatedAt: string;
};
