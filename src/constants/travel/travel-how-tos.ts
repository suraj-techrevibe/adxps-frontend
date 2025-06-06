type TravelHowTo = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
};

export const travelHowTos: TravelHowTo[] = [
  {
    id: "1",
    title: "Submit Request",
    description:
      "Fill out our travel inquiry form with your destination, dates, preferences, and any special requirements. This helps us design a trip tailored to your needs.",
    imageUrl: "/images/travel/how-to-book/form.svg",
  },
  {
    id: "2",
    title: "Get a Plan",
    description:
      "Our travel experts will review your request and reach out with a personalized itinerary, including accommodations, activities, and transport options.",
    imageUrl: "/images/travel/how-to-book/plan.svg",
  },
  {
    id: "3",
    title: "Confirm & Pay",
    description:
      "Once you're happy with the plan, confirm your trip and proceed with secure payment. We’ll finalize the bookings and send you all necessary travel documents.",
    imageUrl: "/images/travel/how-to-book/pay.svg",
  },
];
