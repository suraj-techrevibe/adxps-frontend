import { TravelTypeEnum } from "@workspace/types/travel";

export const travelTypeOptions = [
  {
    label: "One Way",
    value: TravelTypeEnum.ONE_WAY,
  },
  {
    label: "Round Trip",
    value: TravelTypeEnum.RETURN,
  },
];

export const travelTypeWithMulticityOptions = [
  ...travelTypeOptions,
  {
    label: "Multi City",
    value: TravelTypeEnum.MULTI_CITY,
  },
];
