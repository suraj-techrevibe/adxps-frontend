export type itineraries = {
  day: number;
  title: string;
  desription: string;
};

export type TravelTopDestination = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  location: string;
  price: number;
  duration: number;
  cover: string;
  overview: string;
  itineraries: itineraries[];
  includedServices: string[];
  excludedServices: string[];
  galleryImages: string[];
};

export const travelTopDestinations: TravelTopDestination[] = [
  {
    id: "1",
    slug: "discover-thailand-culture-nature-island-vibes",
    title: "Discover Thailand: Culture, Nature & Island Vibes",
    subtitle:
      "Experience the beauty, culture, and excitement of Thailand in this 7-day guided tour through Bangkok, Chiang Mai, and the islands.",
    location: "Thailand",
    price: 899,
    duration: 7,
    cover:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRN5e9mQoYtShQ4L7GsX68zp2AEKbHBniPlVfxu",
    overview:
      "Embark on an unforgettable 7-day journey through Thailand, a land where ancient traditions blend seamlessly with vibrant modern life. From the buzzing streets of Bangkok and the majestic temples of Ayutthaya to the cultural richness of Chiang Mai and the turquoise waters of Phuket's islands, this tour offers the perfect balance of history, adventure, and relaxation. Discover golden temples, sample mouthwatering Thai cuisine, connect with gentle elephants in an ethical sanctuary, and soak up the sun on world-famous beaches. Whether you're a culture enthusiast, a nature lover, or simply seeking a tropical escape, this itinerary is designed to showcase the best that Thailand has to offer, all in one breathtaking adventure.",
    itineraries: [
      {
        day: 1,
        title: "Arrival in Bangkok",
        desription:
          "Arrive in Bangkok, check into your hotel, and enjoy a traditional Thai welcome dinner.",
      },
      {
        day: 2,
        title: "Bangkok City Tour",
        desription:
          "Visit the Grand Palace, Wat Pho, and take a boat ride along the Chao Phraya River.",
      },
      {
        day: 3,
        title: "Ayutthaya Day Trip",
        desription:
          "Explore the ancient city of Ayutthaya, a UNESCO World Heritage Site.",
      },
      {
        day: 4,
        title: "Flight to Chiang Mai",
        desription:
          "Fly to Chiang Mai and enjoy a cultural show and northern Thai dinner.",
      },
      {
        day: 5,
        title: "Elephant Sanctuary Visit",
        desription:
          "Spend the day at an ethical elephant sanctuary interacting with and feeding the elephants.",
      },
      {
        day: 6,
        title: "Island Hopping in Phuket",
        desription:
          "Fly to Phuket and take a speedboat tour to Phi Phi Islands and Maya Bay.",
      },
      {
        day: 7,
        title: "Departure",
        desription:
          "Free time for shopping or beach relaxation before departing Thailand.",
      },
    ],
    includedServices: [
      "Accommodation",
      "Daily Breakfast",
      "Airport Transfers",
      "Domestic Flights",
      "Guided Tours",
      "Entrance Fees",
    ],
    excludedServices: [
      "International Flights",
      "Travel Insurance",
      "Personal Expenses",
      "Meals not mentioned",
    ],
    galleryImages: [
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNsxpMkv4l2M09p4CxHtFXk1vcanE7mIJigNAQ",
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNOnUwNXcfPUiyQshlYE3x7GCIaRM9nwJcVLkB",
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNQ3gCJRD8dWEhSnI057lpOB6aKuVDrkLFCsGN",
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNdP3Dmr7hIpFQeUT65umsZY7c3LDtjvhVC8kW",
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNjF0eAICY8I2r4eVwQt3CT6AnWdkPO7LsHvNu",
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNtmvJkLWQV3HATceW7Uf05v1CSaNu9wmoPsFg",
    ],
  },
  {
    id: "2",
    slug: "discover-nepal-himalayas-culture-wildlife",
    title: "Discover Nepal: Himalayas, Culture & Wildlife",
    subtitle:
      "Discover Nepal’s rich culture, stunning Himalayan landscapes, and diverse wildlife on this 8-day adventure through Kathmandu, Pokhara, and Chitwan.",
    location: "Nepal",
    price: 1050,
    duration: 8,
    cover:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNzcli3RMBLpCrAdnsMUy3zSD1kwo9VRIlZhj5",
    overview:
      "Explore the breathtaking beauty and rich cultural heritage of Nepal in this immersive 8-day adventure. From the bustling streets of Kathmandu and ancient temples of Bhaktapur to the serene lakeside city of Pokhara and the wildlife-rich jungles of Chitwan, this journey offers a perfect blend of history, spirituality, and natural wonders. Witness panoramic Himalayan views, take a scenic mountain flight over Everest, and experience the warmth of Nepali hospitality. Whether you're trekking through the foothills, canoeing in national parks, or wandering sacred stupas, this tour captures the heart and soul of Nepal.",
    itineraries: [
      {
        day: 1,
        title: "Arrival in Kathmandu",
        desription:
          "Welcome to Nepal! Arrive in Kathmandu, transfer to your hotel, and enjoy a traditional Nepali welcome dinner.",
      },
      {
        day: 2,
        title: "Kathmandu Valley Heritage Tour",
        desription:
          "Visit UNESCO World Heritage Sites including Swayambhunath (Monkey Temple), Pashupatinath, Boudhanath, and Patan Durbar Square.",
      },
      {
        day: 3,
        title: "Bhaktapur and Nagarkot",
        desription:
          "Explore the medieval city of Bhaktapur and drive to Nagarkot for a stunning sunset over the Himalayas.",
      },
      {
        day: 4,
        title: "Flight to Pokhara",
        desription:
          "Fly to Pokhara and enjoy a relaxed evening by Phewa Lake with views of the Annapurna range.",
      },
      {
        day: 5,
        title: "Pokhara Exploration",
        desription:
          "Visit Davis Falls, Gupteshwor Cave, World Peace Pagoda, and take a boat ride on Phewa Lake.",
      },
      {
        day: 6,
        title: "Drive to Chitwan National Park",
        desription:
          "Travel to Chitwan and enjoy a cultural Tharu dance performance in the evening.",
      },
      {
        day: 7,
        title: "Chitwan Jungle Safari",
        desription:
          "Take part in a full-day jungle safari with a canoe ride, elephant or jeep safari, and birdwatching.",
      },
      {
        day: 8,
        title: "Return to Kathmandu & Departure",
        desription:
          "Drive back to Kathmandu for your departure or optional extension stay.",
      },
    ],
    includedServices: [
      "Accommodation with breakfast",
      "Domestic flights & transfers",
      "Entrance fees",
      "Experienced English-speaking guide",
      "Jungle safari activities",
      "All ground transportation",
    ],
    excludedServices: [
      "International airfare",
      "Travel insurance",
      "Lunch and dinner (unless specified)",
      "Personal expenses and tips",
    ],
    galleryImages: [
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNl5GxkWa257OyEiRKspv3PwbNfGLdHzQmuoJW",
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNIle5l5oyR87ZeUV1n3a0QqkAs2XBYhPfrLxH",
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNC7SEieI9MmkE7pJoV0dWzayZvCGhKLsUtDbP",
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNCiexzKKI9MmkE7pJoV0dWzayZvCGhKLsUtDb",
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNE8p0740zVrn64380CzdkQiSMZY9UROI5J2wD",
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNUBZGer39o8nODisd7qVCEgPp4SNQFMheZ6Rw",
    ],
  },
  {
    id: "china-001",
    slug: "discover-china-history-landscapes-modernity",
    title: "Discover China: History, Landscapes & Modernity",
    subtitle:
      "Explore China’s timeless wonders and vibrant cities on a 9-day journey through the Great Wall, Terracotta Warriors, pandas, and the skyline of Shanghai.",
    location: "China",
    price: 1280,
    duration: 9,
    cover:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNw2p9MJLAy2EfkN0X8qcPHnd14VzGepYSFLht",
    overview:
      "Experience the wonders of China on this captivating 9-day journey through ancient dynasties, natural beauty, and futuristic cities. From the historic grandeur of Beijing’s Forbidden City and the Great Wall to the charming canals of Suzhou, the panda sanctuaries of Chengdu, and the skyscrapers of Shanghai, this tour blends tradition and innovation. Witness terracotta warriors, cruise the Li River, and sample authentic Chinese cuisine across diverse regions. Whether you're drawn by imperial palaces or buzzing metropolises, China offers a cultural mosaic like no other.",
    itineraries: [
      {
        day: 1,
        title: "Arrival in Beijing",
        desription:
          "Arrive in Beijing and check into your hotel. Evening at leisure to explore Wangfujing Street or rest from your flight.",
      },
      {
        day: 2,
        title: "Great Wall & Ming Tombs",
        desription:
          "Full-day excursion to the Great Wall at Mutianyu, followed by a visit to the Ming Tombs and Sacred Way.",
      },
      {
        day: 3,
        title: "Beijing City Tour",
        desription:
          "Visit Tiananmen Square, the Forbidden City, and the Temple of Heaven. Enjoy a traditional Peking Duck dinner.",
      },
      {
        day: 4,
        title: "Xian & Terracotta Warriors",
        desription:
          "Fly to Xian and explore the world-famous Terracotta Army, followed by a walk along the ancient city wall.",
      },
      {
        day: 5,
        title: "Chengdu Panda Encounter",
        desription:
          "Fly to Chengdu and visit the Giant Panda Research Center. Enjoy local Sichuan cuisine in the evening.",
      },
      {
        day: 6,
        title: "Chengdu to Guilin",
        desription:
          "Fly to Guilin and relax along the Li River with stunning karst scenery. Optional evening cultural show.",
      },
      {
        day: 7,
        title: "Li River Cruise to Yangshuo",
        desription:
          "Take a scenic cruise down the Li River to Yangshuo, with picturesque countryside views and market strolls.",
      },
      {
        day: 8,
        title: "Shanghai City Lights",
        desription:
          "Fly to Shanghai and explore The Bund, Yu Garden, and Nanjing Road. Night cruise on the Huangpu River.",
      },
      {
        day: 9,
        title: "Departure",
        desription:
          "Free time for shopping or visiting a museum before transfer to airport for departure.",
      },
    ],
    includedServices: [
      "Domestic flights and transfers",
      "Accommodation with breakfast",
      "Professional English-speaking guide",
      "Entrance fees to all attractions",
      "Li River cruise",
      "Airport pickup and drop-off",
    ],
    excludedServices: [
      "International airfare",
      "Chinese visa fees",
      "Personal expenses and tips",
      "Meals not specified",
    ],
    galleryImages: [
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNINmu9DoyR87ZeUV1n3a0QqkAs2XBYhPfrLxH",
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNdApTzEhIpFQeUT65umsZY7c3LDtjvhVC8kWJ",
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNe8qGs8JZXQDdt2ifGUyj0MgY3OKR5PxaTS9b",
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNottO5Rtiw06ayiHzsGNLgkSAWeVB7FMhR9xX",
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNP77DteXMrn4F2LaRSsix03fdUWV7ThEQbeAD",
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNMPxDmB81HnNIVzpSY8RmjZOstQGxyA3BuWlL",
    ],
  },
];
