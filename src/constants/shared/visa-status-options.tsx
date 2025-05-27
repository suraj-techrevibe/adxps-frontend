import { VisaStatusEnum } from "@/schemas/shared-schema";

export const visaStatusOptions = [
  {
    label: "Student",
    value: VisaStatusEnum.Student,
  },
  {
    label: "Temporary Graduate",
    value: VisaStatusEnum.TemporaryGraduate,
  },
  {
    label: "Permanent Resident",
    value: VisaStatusEnum.PermanentResident,
  },
  {
    label: "Citizen",
    value: VisaStatusEnum.Citizen,
  },
  {
    label: "Bridging to Student Visa",
    value: VisaStatusEnum.BridgingToStudentVisa,
  },
  {
    label: "Bridging to Temporary Graduate",
    value: VisaStatusEnum.BridgingToTemporaryGraduate,
  },
  {
    label: "Bridging to Permanent Resident",
    value: VisaStatusEnum.BridgingToPermanentResident,
  },
];
