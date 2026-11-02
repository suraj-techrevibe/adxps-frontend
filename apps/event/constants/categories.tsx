import {
  BriefcaseIcon,
  CameraIcon,
  Gamepad2Icon,
  HeartIcon,
  LayoutPanelLeftIcon,
  MusicIcon,
  TrophyIcon,
  UsersIcon,
  UtensilsIcon,
} from "lucide-react";

import { EventCategoryEnum } from "@workspace/types/event";

const categories = [
  {
    label: "Music & Concerts",
    value: EventCategoryEnum.Music,
    icon: MusicIcon,
  },
  {
    label: "Sports & Fitness",
    value: EventCategoryEnum.Sports,
    icon: TrophyIcon,
  },
  {
    label: "Food & Drink",
    value: EventCategoryEnum.Food,
    icon: UtensilsIcon,
  },
  {
    label: "Business & Networking",
    value: EventCategoryEnum.Business,
    icon: BriefcaseIcon,
  },
  {
    label: "Arts & Culture",
    value: EventCategoryEnum.Arts,
    icon: CameraIcon,
  },
  {
    label: "Community & Social",
    value: EventCategoryEnum.Community,
    icon: UsersIcon,
  },
  {
    label: "Health & Wellness",
    value: EventCategoryEnum.Health,
    icon: HeartIcon,
  },
  {
    label: "Gaming & Tech",
    value: EventCategoryEnum.Tech,
    icon: Gamepad2Icon,
  },
  {
    label: "Others",
    value: EventCategoryEnum.Other,
    icon: LayoutPanelLeftIcon,
  },
];

export { categories };
