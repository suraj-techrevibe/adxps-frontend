import { VisaStatusEnum } from "@workspace/types/shared";

export const visaStatusOptions = [
  {
    label: "Student & Training Visa (Subclass 500, 485, 407)",
    value: VisaStatusEnum.StudentAndTrainingVisa,
  },
  {
    label: "Temporary Graduate Visa (Subclass 485)",
    value: VisaStatusEnum.TemporaryGraduateVisa,
  },
  {
    label: "Permanent Resident Visa (Subclass 189, 190, 491)",
    value: VisaStatusEnum.PermanentResidentVisa,
  },
  {
    label: "Employer-Sponsored Visa (Subclass 186, 482, 494)",
    value: VisaStatusEnum.EmployerSponsoredVisa,
  },
  {
    label: "Bridging Visa (Subclass BVA / B / C / D / E)",
    value: VisaStatusEnum.BridgingVisa,
  },
  {
    label: "Bridging to Permanent Residency",
    value: VisaStatusEnum.BridgingToPermanentResidency,
  },
  {
    label: "Working Holiday & Work Visa (Subclass 417, 462, 400, 403)",
    value: VisaStatusEnum.WorkingHolidayAndWorkVisa,
  },
  {
    label: "Business & Investment Visa (Subclass 188)",
    value: VisaStatusEnum.BusinessAndInvestmentVisa,
  },
  { label: "Citizenship", value: VisaStatusEnum.Citizenship },
  { label: "Other Visa", value: VisaStatusEnum.OtherVisa },
];
