export type TravelAirportOption = {
  name: string;
  location: string;
  code: string;
  isHighlighted: boolean;
};

export const travelAirportOptions: TravelAirportOption[] = [
  {
    name: "Sydney Kingsford Smith Airport",
    location: "Sydney, Australia",
    code: "SYD",
    isHighlighted: true,
  },
  {
    name: "Melbourne Airport",
    location: "Melbourne, Australia",
    code: "MEL",
    isHighlighted: true,
  },
  {
    name: "Brisbane Airport",
    location: "Brisbane, Australia",
    code: "BNE",
    isHighlighted: true,
  },
  {
    name: "Perth Airport",
    location: "Perth, Australia",
    code: "PER",
    isHighlighted: true,
  },
  {
    name: "Adelaide Airport",
    location: "Adelaide, Australia",
    code: "ADL",
    isHighlighted: true,
  },
  {
    name: "Canberra Airport",
    location: "Canberra, Australia",
    code: "CBR",
    isHighlighted: false,
  },
  {
    name: "Darwin International Airport",
    location: "Darwin, Australia",
    code: "DRW",
    isHighlighted: true,
  },
  {
    name: "Tribhuvan International Airport",
    location: "Kathmandu, Nepal",
    code: "KTM",
    isHighlighted: true,
  },
  {
    name: "Indira Gandhi International Airport",
    location: "New Delhi, India",
    code: "DEL",
    isHighlighted: true,
  },
  {
    name: "Suvarnabhumi Airport",
    location: "Bangkok, Thailand",
    code: "BKK",
    isHighlighted: true,
  },
  {
    name: "Kuala Lumpur International Airport",
    location: "Kuala Lumpur, Malaysia",
    code: "KUL",
    isHighlighted: true,
  },
  {
    name: "Singapore Changi Airport",
    location: "Changi, Singapore",
    code: "SIN",
    isHighlighted: true,
  },
  {
    name: "Denpasa International Airport",
    location: "Bali, Indonesia",
    code: "DPS",
    isHighlighted: false,
  },
  {
    name: "Tan Son Nhat International Airport",
    location: "Ho Chi Minh City, Vietnam",
    code: "SGN",
    isHighlighted: true,
  },
  {
    name: "Paro International Airport",
    location: "Paro, Bhutan",
    code: "PBH",
    isHighlighted: false,
  },
  {
    name: "Hazrat Shahjalal International Airport",
    location: "Dhaka, Bangladesh",
    code: "DAC",
    isHighlighted: false,
  },
  {
    name: "Heathrow Airport",
    location: "London, UK",
    code: "LHR",
    isHighlighted: false,
  },
  {
    name: "Charles de Gaulle Airport",
    location: "Paris, France",
    code: "CDG",
    isHighlighted: false,
  },
  {
    name: "Frankfurt Airport",
    location: "Frankfurt, Germany",
    code: "FRA",
    isHighlighted: false,
  },
  {
    name: "Amsterdam Schiphol Airport",
    location: "Amsterdam, Netherlands",
    code: "AMS",
    isHighlighted: false,
  },
  {
    name: "Zurich Airport",
    location: "Zurich, Switzerland",
    code: "ZRH",
    isHighlighted: false,
  },
  {
    name: "Madrid Barajas Airport",
    location: "Madrid, Spain",
    code: "MAD",
    isHighlighted: false,
  },
  {
    name: "Rome Fiumicino Airport",
    location: "Rome, Italy",
    code: "FCO",
    isHighlighted: false,
  },
  {
    name: "Los Angeles International Airport",
    location: "Los Angeles, USA",
    code: "LAX",
    isHighlighted: false,
  },
  {
    name: "John F. Kennedy International Airport",
    location: "New York, USA",
    code: "JFK",
    isHighlighted: false,
  },
  {
    name: "Chicago O'Hare International Airport",
    location: "Chicago, USA",
    code: "ORD",
    isHighlighted: false,
  },
  {
    name: "San Francisco International Airport",
    location: "San Francisco, USA",
    code: "SFO",
    isHighlighted: false,
  },
  {
    name: "Dallas Fort Worth International Airport",
    location: "Dallas, USA",
    code: "DFW",
    isHighlighted: false,
  },
  {
    name: "Toronto Pearson International Airport",
    location: "Toronto, Canada",
    code: "YYZ",
    isHighlighted: false,
  },
  // {
  //   name: "Narita International Airport",
  //   location: "Tokyo, Japan",
  //   code: "NRT",
  //   isHighlighted: true,
  // },
  {
    name: "Haneda Airport",
    location: "Tokyo, Japan",
    code: "HND",
    isHighlighted: true,
  },
  {
    name: "Kansai International Airport",
    location: "Osaka, Japan",
    code: "KIX",
    isHighlighted: false,
  },
  {
    name: "Incheon International Airport",
    location: "Seoul, South Korea",
    code: "ICN",
    isHighlighted: false,
  },
  {
    name: "Shanghai Pudong International Airport",
    location: "Shanghai, China",
    code: "PVG",
    isHighlighted: false,
  },
  {
    name: "Guangzhou Baiyun International Airport",
    location: "Guangzhou, China",
    code: "CAN",
    isHighlighted: true,
  },
  {
    name: "Port Moresby International Airport",
    location: "Port Moresby, Papua New Guinea",
    code: "POM",
    isHighlighted: false,
  },
  {
    name: "Auckland Airport",
    location: "Auckland, New Zealand",
    code: "AKL",
    isHighlighted: true,
  },
  {
    name: "Wellington International Airport",
    location: "Wellington, New Zealand",
    code: "WLG",
    isHighlighted: false,
  },
  {
    name: "Christchurch International Airport",
    location: "Christchurch, New Zealand",
    code: "CHC",
    isHighlighted: false,
  },
  {
    name: "Hong Kong International Airport",
    location: "Chek Lap Kok, Hong Kong",
    code: "HKG",
    isHighlighted: false,
  },
  {
    name: "Bandaranaike International Airport",
    location: "Colombo, Sri Lanka",
    code: "CMB",
    isHighlighted: false,
  },
  {
    name: "Dubai International Airport",
    location: "Dubai, UAE",
    code: "DXB",
    isHighlighted: true,
  },
  {
    name: "Hamad International Airport",
    location: "Doha, Qatar",
    code: "DOH",
    isHighlighted: false,
  },
];

export const highlightedAirportOptions = travelAirportOptions.filter(
  (option) => option.isHighlighted
);
