import { BookingPaymentStatusEnum } from "@workspace/types/shared";
import z from "zod";

const updateBookingWorkflowFormSchema = z.object({
  status: z.string().nonempty({
    error: "Please select an option.",
  }),
  adminNotes: z.string().optional(),
});

type UpdateBookingWorkflowFormValues = z.infer<
  typeof updateBookingWorkflowFormSchema
>;

const updateBookingPaymentFormSchema = z
  .object({
    status: z.string().nonempty({
      error: "Please select an option.",
    }),
    amount: z.string().optional(),
    currency: z.string().optional(),
  })
  .superRefine((values, ctx) => {
    if (
      [
        BookingPaymentStatusEnum.PAID,
        BookingPaymentStatusEnum.REFUNDED,
      ].includes(values.status as BookingPaymentStatusEnum)
    ) {
      if (!values.amount) {
        ctx.addIssue({
          code: "custom",
          path: ["amount"],
          message: "Please enter an amount.",
        });
      } else if (values.amount === "") {
        ctx.addIssue({
          code: "custom",
          path: ["amount"],
          message: "Please enter an amount.",
        });
      } else if (isNaN(parseFloat(values.amount))) {
        ctx.addIssue({
          code: "custom",
          path: ["amount"],
          message: "Please enter a valid amount.",
        });
      } else if (parseFloat(values.amount) < 0) {
        ctx.addIssue({
          code: "custom",
          path: ["amount"],
          message: "Amount mustnot be less than 0.",
        });
      }
      if (!values.currency) {
        ctx.addIssue({
          code: "custom",
          path: ["currency"],
          message: "Please select an option",
        });
      } else if (values.currency === "") {
        ctx.addIssue({
          code: "custom",
          path: ["currency"],
          message: "Please select an option",
        });
      }
    }
  });

type UpdateBookingPaymentFormValues = z.infer<
  typeof updateBookingPaymentFormSchema
>;

export {
  updateBookingWorkflowFormSchema,
  type UpdateBookingWorkflowFormValues,
  updateBookingPaymentFormSchema,
  type UpdateBookingPaymentFormValues,
};
