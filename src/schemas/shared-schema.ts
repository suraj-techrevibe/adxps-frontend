export enum SalutationEnum {
  Mr = "Mr",
  Mrs = "Mrs",
  Miss = "Miss",
  None = "None",
}

export enum GenderEnum {
  Male = "male",
  Female = "female",
  Other = "other",
}

export enum VisaStatusEnum {
  Student = "Student",
  TemporaryGraduate = "Temporary Graduate",
  PermanentResident = "Permanent Resident",
  Citizen = "Citizen",
  BridgingToStudentVisa = "Bridging to Student Visa",
  BridgingToTemporaryGraduate = "Bridging to Temporary Graduate",
  BridgingToPermanentResident = "Bridging to Permanent Resident",
}

export type EmptyResponse = {
  message: string;
};
