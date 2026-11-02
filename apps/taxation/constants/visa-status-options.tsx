import { VisaStatusEnum } from "@workspace/types/shared";

export const visaStatusOptions = [
  {
    label: "Student & Training Visa (Subclass 500, 407)",
    value: VisaStatusEnum.StudentAndTrainingVisa,
    fee: 55,
  },
  {
    label: "Temporary Graduate Visa (Subclass 485)",
    value: VisaStatusEnum.TemporaryGraduateVisa,
    fee: 55,
  },
  {
    label: "Permanent Resident Visa (Subclass 189, 190, 491)",
    value: VisaStatusEnum.PermanentResidentVisa,
    fee: 70,
  },
  {
    label: "Employer-Sponsored Visa (Subclass 186, 482, 494)",
    value: VisaStatusEnum.EmployerSponsoredVisa,
    fee: 70,
  },
  {
    label: "Bridging Visa (Subclass BVA / B / C / D / E)",
    value: VisaStatusEnum.BridgingVisa,
    fee: 70,
  },
  {
    label: "Bridging to Permanent Residency",
    value: VisaStatusEnum.BridgingToPermanentResidency,
    fee: 70,
  },
  {
    label: "Working Holiday & Work Visa (Subclass 417, 462, 400, 403)",
    value: VisaStatusEnum.WorkingHolidayAndWorkVisa,
    fee: 70,
  },
  {
    label: "Business & Investment Visa (Subclass 188)",
    value: VisaStatusEnum.BusinessAndInvestmentVisa,
    fee: 70,
  },
  { label: "Citizenship", value: VisaStatusEnum.Citizenship, fee: 70 },
  { label: "Other Visa", value: VisaStatusEnum.OtherVisa, fee: 70 },
];
