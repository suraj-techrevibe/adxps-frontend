import { EmploymentTypeEnum } from "@workspace/types/career";

export const employmentTypeOptions = [
  { label: "Full Time", value: EmploymentTypeEnum.FULL_TIME },
  { label: "Part Time", value: EmploymentTypeEnum.PART_TIME },
  { label: "Intern", value: EmploymentTypeEnum.INTERN },
  { label: "Contract", value: EmploymentTypeEnum.CONTRACT },
];
