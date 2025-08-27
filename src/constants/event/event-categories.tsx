import { EventCategoryEnum } from "@/types/event";
import {
  BriefcaseIcon,
  CameraIcon,
  Gamepad2Icon,
  HeartIcon,
  MusicIcon,
  TrophyIcon,
  UsersIcon,
  UtensilsIcon,
} from "lucide-react";

export const eventCategories = [
  {
    label: "Music & Concerts",
    value: EventCategoryEnum.Music,
    icon: MusicIcon,
    color: "bg-red-500",
    count: "1,250+ events",
  },
  {
    label: "Sports & Fitness",
    value: EventCategoryEnum.Sports,
    icon: TrophyIcon,
    color: "bg-blue-500",
    count: "800+ events",
  },
  {
    label: "Food & Drink",
    value: EventCategoryEnum.Food,
    icon: UtensilsIcon,
    color: "bg-green-500",
    count: "650+ events",
  },
  {
    label: "Business & Networking",
    value: EventCategoryEnum.Business,
    icon: BriefcaseIcon,
    color: "bg-purple-500",
    count: "450+ events",
  },
  {
    label: "Arts & Culture",
    value: EventCategoryEnum.Arts,
    icon: CameraIcon,
    color: "bg-pink-500",
    count: "320+ events",
  },
  {
    label: "Community & Social",
    value: EventCategoryEnum.Community,
    icon: UsersIcon,
    color: "bg-indigo-500",
    count: "280+ events",
  },
  {
    label: "Health & Wellness",
    value: EventCategoryEnum.Health,
    icon: HeartIcon,
    color: "bg-teal-500",
    count: "190+ events",
  },
  {
    label: "Gaming & Tech",
    value: EventCategoryEnum.Tech,
    icon: Gamepad2Icon,
    color: "bg-orange-500",
    count: "150+ events",
  },
];
