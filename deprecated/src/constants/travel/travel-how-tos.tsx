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
      "Share your destination, dates, preferences, and special needs so we can plan your perfect trip.",
    icon: Icons.browser,
  },
  {
    id: "2",
    title: "Get a Plan",
    description:
      "Our travel experts will review your request and send you a tailored itinerary with stays and activities.",
    icon: Icons.gears,
  },
  {
    id: "3",
    title: "Confirm & Pay",
    description:
      "After you approve the plan, make a payment, and we’ll handle everything and send your documents.",
    icon: Icons.coins,
  },
];
