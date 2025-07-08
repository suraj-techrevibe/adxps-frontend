import { TravelTypeEnum } from "@/schemas/travel-schema";

export const travelTypeOptions = [
  {
    label: "One Way",
    value: TravelTypeEnum.ONE_WAY,
  },
  {
    label: "Two Way",
    value: TravelTypeEnum.TWO_WAY,
  },
];

export const travelTypeWithMulticityOptions = [
  ...travelTypeOptions,
  {
    label: "Multi City",
    value: TravelTypeEnum.MULTI_CITY,
  },
];
