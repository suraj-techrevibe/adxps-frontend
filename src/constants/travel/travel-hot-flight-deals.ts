import {
  TicketCategoryEnum,
  TravelHotFlightDeal,
  TravelTypeEnum,
} from "@/types/travel";

export const travelHotFlightDeals: TravelHotFlightDeal[] = [
  {
    id: "1",
    title: "Sydney (SYD) to Kathmandu (KTM)",
    departureLocation: "Sydney, Australia",
    destinationLocation: "Kathmandu, Nepal",
    price: 2100,
    ticketCategory: TicketCategoryEnum.ECONOMY,
    travelType: TravelTypeEnum.RETURN,
    cover:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNlAeWQPa257OyEiRKspv3PwbNfGLdHzQmuoJW",
  },
  {
    id: "2",
    title: "Sydney (SYD) to New Delhi (DEL)",
    departureLocation: "Sydney, Australia",
    destinationLocation: "New Delhi, India",
    price: 2100,
    ticketCategory: TicketCategoryEnum.ECONOMY,
    travelType: TravelTypeEnum.RETURN,
    cover:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNwpt9cULAy2EfkN0X8qcPHnd14VzGepYSFLht",
  },
  {
    id: "3",
    title: "Sydney (SYD) to Bali (DPS)",
    departureLocation: "Sydney, Australia",
    destinationLocation: "Bali, Indonesia",
    price: 600,
    ticketCategory: TicketCategoryEnum.ECONOMY,
    travelType: TravelTypeEnum.RETURN,
    cover:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNIjw7aToyR87ZeUV1n3a0QqkAs2XBYhPfrLxH",
  },
  {
    id: "4",
    title: "Sydney (SYD) to Tokyo (HND)",
    departureLocation: "Sydney, Australia",
    destinationLocation: "Tokyo, Japan",
    price: 800,
    ticketCategory: TicketCategoryEnum.ECONOMY,
    travelType: TravelTypeEnum.RETURN,
    cover:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNnpY7oZAdWE5botg386TuMpDnq4RSdw0xzfXZ",
  },
  {
    id: "5",
    title: "Sydney (SYD) to Bangkok (BKK)",
    departureLocation: "Sydney, Australia",
    destinationLocation: "Bangkok, Thailand",
    price: 1500,
    ticketCategory: TicketCategoryEnum.ECONOMY,
    travelType: TravelTypeEnum.RETURN,
    cover:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNCUgUuUI9MmkE7pJoV0dWzayZvCGhKLsUtDbP",
  },
  {
    id: "6",
    title: "Sydney (SYD) to London (LHR)",
    departureLocation: "Sydney, Australia",
    destinationLocation: "London, UK",
    price: 2900,
    ticketCategory: TicketCategoryEnum.ECONOMY,
    travelType: TravelTypeEnum.RETURN,
    cover:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNwpMbcrLAy2EfkN0X8qcPHnd14VzGepYSFLht",
  },
];
