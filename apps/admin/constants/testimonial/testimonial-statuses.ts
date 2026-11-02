import { TestimonialStatusEnum } from "@workspace/types/testimonial";

export const testimonialStatuses = [
  {
    label: "Draft",
    value: TestimonialStatusEnum.DRAFT,
    className: "bg-primary text-white",
  },
  {
    label: "Published",
    value: TestimonialStatusEnum.PUBLISHED,
    className: "bg-teal-500 dark:bg-teal-600 text-white",
  },
  {
    label: "Archived",
    value: TestimonialStatusEnum.ARCHIVED,
    className: "bg-destructive text-white",
  },
];
