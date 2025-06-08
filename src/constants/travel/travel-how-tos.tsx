import { JSX } from "react";

import { IconProps, Icons } from "@/components/shared/icons";

type TravelHowTo = {
  id: string;
  title: string;
  description: string;
  icon: (props: IconProps) => JSX.Element;
};

export const travelHowTos: TravelHowTo[] = [
  {
    id: "1",
    title: "Submit Request",
    description:
      "Fill out our travel inquiry form with your destination, dates, preferences, and any special requirements. This helps us design a trip tailored to your needs.",
    icon: Icons.browser,
  },
  {
    id: "2",
    title: "Get a Plan",
    description:
      "Our travel experts will review your request and reach out with a personalized itinerary, including accommodations, activities, and transport options.",
    icon: Icons.gears,
  },
  {
    id: "3",
    title: "Confirm & Pay",
    description:
      "Once you're happy with the plan, confirm your trip and proceed with secure payment. We’ll finalize the bookings and send you all necessary travel documents.",
    icon: Icons.coins,
  },
];
