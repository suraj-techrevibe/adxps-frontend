export enum TestimonialStatusEnum {
  DRAFT = "DRAFT",
  PUBLISHED = "PUBLISHED",
  ARCHIVED = "ARCHIVED",
}

export type Testimonial = {
  id: string;
  quote: string;
  rating: number;
  user: {
    name: string;
    role: string;
    avatar: string;
  };
  siteScopes: string[];
  status: TestimonialStatusEnum;
  createdAt: string;
  updatedAt: string;
};

export type TestimonialCreatePayload = {
  quote: string;
  rating: number;
  user: {
    name: string;
    role: string;
    avatar: string;
  };
  siteScopes: string[];
};

export type TestimonialUpdatePayload = {
  id: string;
  body: TestimonialCreatePayload;
};

export type TestimonialChangeStatusPayload = {
  id: string;
  body: {
    status: string;
  };
};
