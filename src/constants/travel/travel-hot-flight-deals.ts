import { TicketCategoryEnum, TravelTypeEnum } from "@/schemas/travel-schema";

type TravelHotFlightDeal = {
  id: string;
  title: string;
  departureLocation: string;
  destinationLocation: string;
  price: number;
  ticketCategory: string;
  travelType: string;
};

export const travelHotFlightDeals: TravelHotFlightDeal[] = [
  {
    id: "1",
    title: "Sydney (SYD) to Kathmandu (KTM)",
    departureLocation: "Sydney, Australia",
    destinationLocation: "Kathmandu, Nepal",
    price: 520,
    ticketCategory: TicketCategoryEnum.ECONOMY,
    travelType: TravelTypeEnum.ONE_WAY,
  },
  {
    id: "2",
    title: "Melbourne (MEL) to New Delhi (DEL)",
    departureLocation: "Melbourne, Australia",
    destinationLocation: "New Delhi, India",
    price: 470,
    ticketCategory: TicketCategoryEnum.BUSINESS_CLASS,
    travelType: TravelTypeEnum.TWO_WAY,
  },
  {
    id: "3",
    title: "Brisbane (BNE) to Gold Coast (OOL)",
    departureLocation: "Brisbane, Australia",
    destinationLocation: "Gold Coast, Australia",
    price: 120,
    ticketCategory: TicketCategoryEnum.FIRST_CLASS,
    travelType: TravelTypeEnum.ONE_WAY,
  },
  {
    id: "4",
    title: "Adelaide (ADL) to Hobart (HBA)",
    departureLocation: "Adelaide, Australia",
    destinationLocation: "Hobart, Australia",
    price: 150,
    ticketCategory: TicketCategoryEnum.ECONOMY,
    travelType: TravelTypeEnum.ONE_WAY,
  },
  {
    id: "5",
    title: "Perth (PER) to Darwin (DRW)",
    departureLocation: "Perth, Australia",
    destinationLocation: "Darwin, Australia",
    price: 310,
    ticketCategory: TicketCategoryEnum.BUSINESS_CLASS,
    travelType: TravelTypeEnum.ONE_WAY,
  },
  {
    id: "6",
    title: "Canberra (CBR) to Cairns (CNS)",
    departureLocation: "Canberra, Australia",
    destinationLocation: "Cairns, Australia",
    price: 280,
    ticketCategory: TicketCategoryEnum.ECONOMY,
    travelType: TravelTypeEnum.TWO_WAY,
  },
];
