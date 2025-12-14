export enum EmploymentTypeEnum {
  FULL_TIME = "FULL_TIME",
  PART_TIME = "PART_TIME",
  INTERN = "INTERN",
  CONTRACT = "CONTRACT",
}

export enum ExperienceLevelEnum {
  JUNIOR = "JUNIOR",
  MID = "MID",
  SENIOR = "SENIOR",
}

export enum WorkSettingEnum {
  ON_SITE = "ON_SITE",
  REMOTE = "REMOTE",
  HYBRID = "HYBRID",
}

export enum CareerStatusEnum {
  DRAFT = "DRAFT",
  PUBLISHED = "PUBLISHED",
  ARCHIVED = "ARCHIVED",
}

export type Career = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  department: string;
  employmentType: EmploymentTypeEnum;
  experienceLevel: ExperienceLevelEnum;
  workSetting: WorkSettingEnum;
  location: string | null;
  salary: {
    min: number | null;
    max: number | null;
    currency: string | null;
    isNegotiable: boolean;
  };
  numberOfCandidate: number;
  description: string;
  qualifications: string;
  responsibilities: string;
  deadline: string;
  status: CareerStatusEnum;
  updatedAt: string;
  createdAt: string;
};

export type CareerCreatePayload = {
  title: string;
  summary: string;
  department: string;
  employmentType: string;
  experienceLevel: string;
  workSetting: string;
  location: string | null;
  salary: {
    min: number | null;
    max: number | null;
    currency: string | null;
    isNegotiable: boolean;
  };
  numberOfCandidate: number;
  description: string;
  qualifications: string;
  responsibilities: string;
  deadline: string;
};

export type CareerUpdatePayload = {
  id: string;
  body: CareerCreatePayload;
};

export type CareerChangeStatusPayload = {
  id: string;
  body: {
    status: string;
  };
};
