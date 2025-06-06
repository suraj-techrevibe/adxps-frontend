type TravelDestination = {
  id: string;
  title: string;
  price: number;
  totalDays: number;
  imageUrl: string;
};

export const travelTopDestinations: TravelDestination[] = [
  {
    id: "1",
    title: "Rome, Italy",
    price: 7000,
    totalDays: 5,
    imageUrl: "",
  },
  {
    id: "2",
    title: "London, England",
    price: 8000,
    totalDays: 7,
    imageUrl: "",
  },
  {
    id: "3",
    title: "Kathmandu, Nepal",
    price: 5000,
    totalDays: 3,
    imageUrl: "",
  },
  {
    id: "4",
    title: "Mumbai, India",
    price: 4000,
    totalDays: 4,
    imageUrl: "",
  },
  {
    id: "5",
    title: "Tokyo, Japan",
    price: 10000,
    totalDays: 6,
    imageUrl: "",
  },
  {
    id: "6",
    title: "Hongkong, China",
    price: 7500,
    totalDays: 5,
    imageUrl: "",
  },
];
