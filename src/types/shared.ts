export enum SalutationEnum {
  Mr = "Mr",
  Mrs = "Mrs",
  Miss = "Miss",
  None = "None",
}

export enum GenderEnum {
  Male = "Male",
  Female = "Female",
  Other = "Other",
}

export enum VisaStatusEnum {
  StudentAndTrainingVisa = "Student and Training Visa",
  TemporaryGraduateVisa = "Temporary Graduate Visa",
  PermanentResidentVisa = "Permanent Resident Visa",
  EmployerSponsoredVisa = "Employer Sponsored Visa",
  BridgingVisa = "Bridging Visa",
  BridgingToPermanentResidency = "Bridging to Permanent Residency",
  WorkingHolidayAndWorkVisa = "Working Holiday and Work Visa",
  BusinessAndInvestmentVisa = "Business and Investment Visa",
  Citizenship = "Citizenship",
  OtherVisa = "Other Visa",
}

export type OrganizationMember = {
  name: string;
  role: string;
  imageUrl: string;
  bio: string;
};
