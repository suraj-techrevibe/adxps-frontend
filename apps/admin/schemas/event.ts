import { z } from "zod";
import { isAfter, isBefore, set } from "date-fns";

import { isValidPhoneNumber } from "@workspace/ui/components/phone-input";

const eventFormSchema = z
  .object({
    title: z
      .string()
      .trim()
      .nonempty({
        message: "Please enter title.",
      })
      .min(10, {
        message: "Title must be at least 10 characters long.",
      }),
    description: z
      .string()
      .trim()
      .nonempty({
        message: "Please enter description.",
      })
      .min(50, {
        message: "Description must be at least 50 characters long.",
      }),
    categories: z.array(z.string()).min(1, {
      message: "Please select at least one option.",
    }),
    cover: z
      .object({
        files: z.array(z.instanceof(File)),
        asset: z.string().trim().optional(),
      })
      .refine((values) => values.asset, {
        message: "Please upload cover image",
        path: ["files"],
      })
      .refine((values) => z.string().url().safeParse(values.asset).success, {
        message: "Cover image must be an url",
        path: ["files"],
      }),
    venue: z.object({
      name: z
        .string()
        .trim()
        .nonempty({
          message: "Please enter venue name.",
        })
        .min(2, {
          message: "Venue name must be at least 2 characters long.",
        }),
      streetAddress: z
        .string()
        .trim()
        .nonempty({
          message: "Please enter street address.",
        })
        .min(2, {
          message: "Street Address must be at least 2 characters long.",
        }),
      city: z
        .string()
        .trim()
        .nonempty({
          message: "Please enter city.",
        })
        .min(2, {
          message: "City must be at least 2 characters long.",
        }),
      state: z.string().trim().nonempty({
        message: "Please select an option.",
      }),
      country: z
        .string()
        .trim()
        .nonempty({
          message: "Please enter country.",
        })
        .min(2, {
          message: "Country must be at least 2 characters long.",
        }),
      postalCode: z.string().trim().nonempty({
        message: "Please enter postal code.",
      }),
      coordinates: z.object({
        lat: z.string().trim().optional(),
        lng: z.string().trim().optional(),
      }),
    }),
    schedule: z.object({
      occurrences: z.array(
        z
          .object({
            date: z
              .date()
              .nullable()
              .refine((value) => value, {
                message: "Please select date.",
              }),
            entryTime: z
              .string()
              .trim()
              .nonempty({
                message: "Please enter entry time.",
              })
              .refine(
                (value) =>
                  value.match(
                    /^(?:([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?|(?:0?[1-9]|1[0-2]):[0-5]\d(?::[0-5]\d)?\s?[APap][Mm])$/
                  ),
                {
                  error: "Please enter a valid entry time.",
                }
              ),
            startTime: z
              .string()
              .trim()
              .nonempty({
                message: "Please enter start time.",
              })
              .refine(
                (value) =>
                  value.match(
                    /^(?:([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?|(?:0?[1-9]|1[0-2]):[0-5]\d(?::[0-5]\d)?\s?[APap][Mm])$/
                  ),
                {
                  error: "Please enter a valid start time.",
                }
              ),
            endTime: z
              .string()
              .trim()
              .nonempty({
                message: "Please enter end time.",
              })
              .refine(
                (value) =>
                  value.match(
                    /^(?:([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?|(?:0?[1-9]|1[0-2]):[0-5]\d(?::[0-5]\d)?\s?[APap][Mm])$/
                  ),
                {
                  error: "Please enter a valid end time.",
                }
              ),
          })
          .superRefine((values, ctx) => {
            let startDateTime: Date | null = null;
            let endDateTime: Date | null = null;
            let entryDateTime: Date | null = null;

            if (values.date && values.startTime.length > 0) {
              const [sh, sm] = values.startTime.split(":").map(Number);
              startDateTime = set(values.date, {
                hours: sh,
                minutes: sm,
              });
            }

            if (values.date && values.endTime.length > 0) {
              const [eh, em] = values.endTime.split(":").map(Number);
              endDateTime = set(values.date, { hours: eh, minutes: em });
            }

            if (values.date && values.entryTime.length > 0) {
              const [enH, enM] = values.entryTime.split(":").map(Number);
              entryDateTime = set(values.date, {
                hours: enH,
                minutes: enM,
              });
            }

            if (
              startDateTime &&
              endDateTime &&
              !isAfter(endDateTime, startDateTime)
            ) {
              ctx.addIssue({
                code: "custom",
                message: "End time must be after start time.",
                path: ["endTime"],
              });
            }

            if (
              startDateTime &&
              entryDateTime &&
              !isBefore(entryDateTime, startDateTime)
            ) {
              ctx.addIssue({
                code: "custom",
                message: "Entry time must be before start time.",
                path: ["entryTime"],
              });
            }
          })
      ),
      timezone: z
        .string()
        .trim()
        .nonempty({
          message: "Please enter timezone.",
        })
        .refine(
          (val) => {
            const validTimezones = new Set(Intl.supportedValuesOf("timeZone"));
            return validTimezones.has(val);
          },
          {
            message: "Timezone is invalid",
          }
        ),
    }),
    isFree: z.string().nonempty({
      message: "Please select an option",
    }),
    currency: z.string().trim().optional(),
    tickets: z.array(
      z.object({
        variant: z
          .string()
          .trim()
          .nonempty({
            message: "Please enter ticket name.",
          })
          .min(2, {
            message: "Ticket name must be at least 2 charcters long.",
          })
          .refine(
            (value) =>
              !["booking", "fee"].some((word) =>
                value.toLowerCase().includes(word)
              ),
            {
              message: "Please use another name for variant.",
            }
          ),
        price: z
          .string()
          .trim()
          .nonempty({
            message: "Please enter ticket price.",
          })
          .refine((value) => !isNaN(Number(value)), {
            message: "Ticket price must be number.",
          })
          .refine((value) => Number(value) >= 0, {
            message: "Ticket price must not be less than 0.",
          }),
        total: z.string().trim().optional(),
        bookingFee: z.string().trim().optional(),
      })
    ),
    guests: z.array(
      z.object({
        name: z
          .string()
          .trim()
          .nonempty({
            message: "Please enter guest name.",
          })
          .min(2, {
            message: "Guest name must be at least 2 characters long",
          }),
        title: z
          .string()
          .trim()
          .nonempty({
            message: "Please enter guest title.",
          })
          .min(2, {
            message: "Guest title must be at least 2 characters long",
          }),
      })
    ),
    organizer: z.object({
      name: z
        .string()
        .trim()
        .nonempty({
          message: "Please enter organizer name.",
        })
        .min(2, {
          message: "Organizer name must be at least 2 characters long",
        }),
      email: z
        .string()
        .trim()
        .nonempty({
          message: "Please enter organizer email.",
        })
        .refine(
          (value) =>
            value.match(
              /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-\.]*)[a-z0-9_+-]@([a-z0-9][a-z0-9\-]*\.)+[a-z]{2,}$/i
            ),
          {
            error: "Please enter a valid email.",
          }
        ),
    }),
    refundPolicy: z.object({
      deadline: z.date().nullable(),
      description: z.string().trim().optional(),
    }),
    minimumAge: z
      .string()
      .trim()
      .optional()
      .refine(
        (value) => {
          if (value === undefined) {
            return true;
          }

          if (value.length === 0) {
            return true;
          }

          return Number.isInteger(Number(value));
        },
        {
          message: "Minimum age must be an whole number.",
        }
      ),
    isTransferable: z.string().optional(),
    tags: z.array(
      z.string().trim().nonempty({
        message: "Please enter tag",
      })
    ),
    isExternalEvent: z.string().nonempty({
      message: "Please select an option",
    }),
    redirectLink: z.string().trim().optional(),
    hightlightText: z.string().trim().optional(),
  })
  .superRefine((values, ctx) => {
    if (values.isFree === "no") {
      if (values?.currency?.length === 0) {
        ctx.addIssue({
          code: "custom",
          message: "Please enter currency.",
          path: ["currency"],
        });
      } else if (!/^[A-Z]{3}$/.test(values.currency!)) {
        ctx.addIssue({
          code: "custom",
          message: "Currency must be 3 uppercase letters.",
          path: ["currency"],
        });
      }

      if (values.tickets.length === 0) {
        ctx.addIssue({
          code: "custom",
          message: "Please add at least one ticket item.",
          path: ["tickets"],
        });
      }

      const seen = new Map<string, number>();

      values.tickets.forEach((ticket, index) => {
        const key = ticket.variant.trim().toLowerCase();

        if (seen.has(key)) {
          ctx.addIssue({
            code: "custom",
            message: "Ticket variant must be unique.",
            path: ["tickets", index, "variant"],
          });
          ctx.addIssue({
            code: "custom",
            message: "Duplicate of this ticket name exists.",
            path: ["tickets", seen.get(key)!, "variant"],
          });
        } else {
          seen.set(key, index);
        }
      });

      if (!values.refundPolicy.deadline) {
        ctx.addIssue({
          code: "custom",
          message: "Please select date.",
          path: ["refundPolicy", "deadline"],
        });
      }

      if (!values.refundPolicy.description) {
        ctx.addIssue({
          code: "custom",
          message: "Please enter refund policy.",
          path: ["refundPolicy", "description"],
        });
      } else if (values.refundPolicy.description.length === 0) {
        ctx.addIssue({
          code: "custom",
          message: "Please enter refund policy.",
          path: ["refundPolicy", "description"],
        });
      } else if (values.refundPolicy.description.length < 25) {
        ctx.addIssue({
          code: "custom",
          message: "Refund policy must be at least 25 characters long.",
          path: ["refundPolicy", "description"],
        });
      }

      if (!values.isTransferable) {
        ctx.addIssue({
          code: "custom",
          message: "Please select an option.",
          path: ["isTransferable"],
        });
      } else if (values.isTransferable.length === 0) {
        ctx.addIssue({
          code: "custom",
          message: "Please select an option.",
          path: ["isTransferable"],
        });
      }
    }

    if (values.isExternalEvent === "yes") {
      if (!values.redirectLink) {
        ctx.addIssue({
          code: "custom",
          message: "Please enter redirect link.",
          path: ["redirectLink"],
        });
      } else if (values.redirectLink.length === 0) {
        ctx.addIssue({
          code: "custom",
          message: "Please enter redirect link.",
          path: ["redirectLink"],
        });
      } else if (
        !/^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[^\s]*)?$/.test(
          values.redirectLink
        )
      ) {
        ctx.addIssue({
          code: "custom",
          message: "Please enter a valid url.",
          path: ["redirectLink"],
        });
      }
    } else {
      values.tickets.forEach((ticket, index) => {
        if (!ticket.total) {
          ctx.addIssue({
            code: "custom",
            message: "Please enter number of tickets.",
            path: ["tickets", index, "total"],
          });
        } else if (ticket.total.length === 0) {
          ctx.addIssue({
            code: "custom",
            message: "Please enter number of tickets.",
            path: ["tickets", index, "total"],
          });
        } else if (isNaN(Number(ticket.total))) {
          ctx.addIssue({
            code: "custom",
            message: "Ticket total must be number.",
            path: ["tickets", index, "total"],
          });
        } else if (Number(ticket.total) < 0) {
          ctx.addIssue({
            code: "custom",
            message: "Ticket total must not be less than 0.",
            path: ["tickets", index, "total"],
          });
        }

        if (!ticket.bookingFee) {
          ctx.addIssue({
            code: "custom",
            message: "Please enter ticket booking fee.",
            path: ["tickets", index, "bookingFee"],
          });
        } else if (ticket.bookingFee.length === 0) {
          ctx.addIssue({
            code: "custom",
            message: "Please enter ticket booking fee.",
            path: ["tickets", index, "bookingFee"],
          });
        } else if (isNaN(Number(ticket.bookingFee))) {
          ctx.addIssue({
            code: "custom",
            message: "Ticket booking fee must be number.",
            path: ["tickets", index, "bookingFee"],
          });
        } else if (Number(ticket.bookingFee) < 0) {
          ctx.addIssue({
            code: "custom",
            message: "Ticket booking fee must not be less than 0.",
            path: ["tickets", index, "bookingFee"],
          });
        }
      });
    }
  });

type EventFormValues = z.infer<typeof eventFormSchema>;

const eventBookingFormSchema = z.object({
  tickets: z
    .record(z.string(), z.number())
    .refine(
      (value) =>
        Object.values(value).reduce((sum, quantity) => sum + quantity, 0) > 0,
      {
        message: "Please add at least one ticket to proceed.",
      }
    ),
  customer: z.object({
    name: z.string().trim().nonempty({
      message: "Please enter full name.",
    }),
    email: z
      .string()
      .trim()
      .nonempty({
        message: "Please enter email address.",
      })
      .refine(
        (value) =>
          value.match(
            /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-\.]*)[a-z0-9_+-]@([a-z0-9][a-z0-9\-]*\.)+[a-z]{2,}$/i
          ),
        {
          error: "Please enter a valid email address.",
        }
      ),
    phone: z
      .string()
      .nonempty({
        message: "Please enter phone number.",
      })
      .refine((value) => isValidPhoneNumber(value), {
        message: "Please enter a valid phone number.",
      }),
  }),
  paymentMethod: z.string({}).trim().nonempty({
    message: "Please select payment method.",
  }),
});

type EventBookingFormValues = z.infer<typeof eventBookingFormSchema>;

export {
  eventFormSchema,
  type EventFormValues,
  eventBookingFormSchema,
  type EventBookingFormValues,
};
