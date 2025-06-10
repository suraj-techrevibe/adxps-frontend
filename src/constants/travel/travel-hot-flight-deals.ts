type TravelHotFlightDeal = {
  id: string;
  departureLocation: string;
  destinationLocation: string;
  price: number;
  ticketCategory: string;
  travelType: string;
};

export const travelHotFlightDeals: TravelHotFlightDeal[] = [
  {
    id: "1",
    departureLocation: "Sydney (SYD)",
    destinationLocation: "Kathmandu (KTM)",
    price: 520,
    ticketCategory: "Economy",
    travelType: "One Way",
  },
  {
    id: "2",
    departureLocation: "Melbourne (MEL)",
    destinationLocation: "New Delhi (DEL)",
    price: 470,
    ticketCategory: "Economy",
    travelType: "Two Way",
  },
  {
    id: "3",
    departureLocation: "Brisbane (BNE)",
    destinationLocation: "Gold Coast (OOL)",
    price: 120,
    ticketCategory: "Business",
    travelType: "One Way",
  },
  {
    id: "4",
    departureLocation: "Adelaide (ADL)",
    destinationLocation: "Hobart (HBA)",
    price: 150,
    ticketCategory: "First Class",
    travelType: "One Way",
  },
  {
    id: "5",
    departureLocation: "Perth (PER)",
    destinationLocation: "Darwin (DRW)",
    price: 310,
    ticketCategory: "Economy",
    travelType: "One Way",
  },
  {
    id: "6",
    departureLocation: "Canberra (CBR)",
    destinationLocation: "Cairns (CNS)",
    price: 280,
    ticketCategory: "Buisness",
    travelType: "Two Way",
  },
];
