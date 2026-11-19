import { z } from "zod";
import { isAfter, isBefore, set } from "date-fns";

import { isValidPhoneNumber } from "@workspace/ui/components/phone-input";

const eventFormSchema = z
  .object({
    title: z
      .string()
      .trim()
      .nonempty({
        error: "Please enter title.",
      })
      .min(10, {
        error: "Title must be at least 10 characters long.",
      }),
    description: z
      .string()
      .trim()
      .nonempty({
        error: "Please enter description.",
      })
      .min(50, {
        error: "Description must be at least 50 characters long.",
      }),
    categories: z.array(z.string()).min(1, {
      error: "Please select at least one option.",
    }),
    cover: z
      .object({
        files: z.array(z.instanceof(File)),
        asset: z.string().trim().optional(),
      })
      .refine((values) => values.asset, {
        error: "Please upload cover image",
        path: ["files"],
      })
      .refine((values) => z.string().url().safeParse(values.asset).success, {
        error: "Cover image must be an url",
        path: ["files"],
      }),
    images: z
      .object({
        files: z.array(z.instanceof(File)),
        assets: z.array(z.string().trim().url()),
      })
      .refine((values) => values.assets.length <= 3, {
        error: "Maximum 3 gallery images allowed",
        path: ["files"],
      }),
    venue: z.object({
      name: z
        .string()
        .trim()
        .nonempty({
          error: "Please enter venue name.",
        })
        .min(2, {
          error: "Venue name must be at least 2 characters long.",
        }),
      streetAddress: z
        .string()
        .trim()
        .nonempty({
          error: "Please enter street address.",
        })
        .min(2, {
          error: "Street Address must be at least 2 characters long.",
        }),
      city: z
        .string()
        .trim()
        .nonempty({
          error: "Please enter city.",
        })
        .min(2, {
          error: "City must be at least 2 characters long.",
        }),
      state: z.string().trim().nonempty({
        error: "Please select an option.",
      }),
      country: z
        .string()
        .trim()
        .nonempty({
          error: "Please enter country.",
        })
        .min(2, {
          error: "Country must be at least 2 characters long.",
        }),
      postalCode: z.string().trim().nonempty({
        error: "Please enter postal code.",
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
                error: "Please select date.",
              }),
            entryTime: z
              .string()
              .trim()
              .nonempty({
                error: "Please enter entry time.",
              })
              .refine(
                (value) =>
                  value.match(
                    /^(?:([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?|(?:0?[1-9]|1[0-2]):[0-5]\d(?::[0-5]\d)?\s?[APap][Mm])$/,
                  ),
                {
                  error: "Please enter a valid entry time.",
                },
              ),
            startTime: z
              .string()
              .trim()
              .nonempty({
                error: "Please enter start time.",
              })
              .refine(
                (value) =>
                  value.match(
                    /^(?:([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?|(?:0?[1-9]|1[0-2]):[0-5]\d(?::[0-5]\d)?\s?[APap][Mm])$/,
                  ),
                {
                  error: "Please enter a valid start time.",
                },
              ),
            endTime: z
              .string()
              .trim()
              .nonempty({
                error: "Please enter end time.",
              })
              .refine(
                (value) =>
                  value.match(
                    /^(?:([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?|(?:0?[1-9]|1[0-2]):[0-5]\d(?::[0-5]\d)?\s?[APap][Mm])$/,
                  ),
                {
                  error: "Please enter a valid end time.",
                },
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
                error: "End time must be after start time.",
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
                error: "Entry time must be before start time.",
                path: ["entryTime"],
              });
            }
          }),
      ),
      timezone: z.string().trim().nonempty({
        error: "Please enter timezone.",
      }),
      // .refine(
      //   (val) => {
      //     const validTimezones = new Set(Intl.supportedValuesOf("timeZone"));
      //     return validTimezones.has(val);
      //   },
      //   {
      //     error: "Timezone is invalid",
      //   }
      // ),
    }),
    isFree: z.string().nonempty({
      error: "Please select an option",
    }),
    currency: z.string().trim().optional(),
    tickets: z
      .array(
        z.object({
          variant: z
            .string()
            .trim()
            .nonempty({
              error: "Please enter ticket name.",
            })
            .min(2, {
              error: "Ticket name must be at least 2 charcters long.",
            })
            .refine(
              (value) =>
                !["booking", "fee"].some((word) =>
                  value.toLowerCase().includes(word),
                ),
              {
                error: "Please use another name for variant.",
              },
            ),
          price: z.string().trim().optional(),
          bookingFee: z.string().trim().optional(),
          isLimited: z.string().nonempty({
            error: "Please select an option.",
          }),
          total: z.string().trim().optional(),
          sold: z.string().trim().optional(),
        }),
      )
      .min(1, {
        error: "Please add at least one ticket item.",
      }),
    partnersAndCommunities: z.array(
      z.object({
        name: z
          .string()
          .trim()
          .nonempty({
            error: "Please enter partner or community name.",
          })
          .min(2, {
            error:
              "Partner or community name must be at least 2 characters long",
          }),
        role: z
          .string()
          .trim()
          .nonempty({
            error: "Please enter partner or community role.",
          })
          .min(2, {
            error:
              "Partner or community role must be at least 2 characters long",
          }),
        phone: z.string().trim().optional(),
        avatar: z.string().trim().optional(),
      }),
    ),
    organizer: z.object({
      name: z
        .string()
        .trim()
        .nonempty({
          error: "Please enter organizer name.",
        })
        .min(2, {
          error: "Organizer name must be at least 2 characters long",
        }),
      email: z
        .string()
        .trim()
        .nonempty({
          error: "Please enter organizer email.",
        })
        .refine(
          (value) =>
            value.match(
              /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-\.]*)[a-z0-9_+-]@([a-z0-9][a-z0-9\-]*\.)+[a-z]{2,}$/i,
            ),
          {
            error: "Please enter a valid email.",
          },
        ),
      avatar: z.string().trim().optional(),
    }),
    policy: z.string().trim().optional(),
    minimumAge: z
      .string()
      .trim()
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
          error: "Minimum age must be an whole number.",
        },
      )
      .optional(),
    isTransferable: z.string().nonempty({
      error: "Please select an option.",
    }),
    tags: z.array(
      z.string().trim().nonempty({
        error: "Please enter tag.",
      }),
    ),
    isExternalEvent: z.string().nonempty({
      error: "Please select an option.",
    }),
    redirectLink: z.string().trim().optional(),
    hightlightText: z.string().trim().optional(),
    allowCustomPrice: z.string().nonempty({
      error: "Please select an option.",
    }),
    customPriceAmount1: z.string().trim().optional(),
    customPriceAmount2: z.string().trim().optional(),
    customPriceAmount3: z.string().trim().optional(),
    customPriceNote: z.string().trim().optional(),
    platformFeePercent: z
      .string()
      .trim()
      .refine((value) => value !== "" && Number(value) >= 0 && Number(value) <= 100, {
        error: "Platform fee must be between 0 and 100.",
      }),
  })
  .superRefine((values, ctx) => {
    if (values.isFree === "no") {
      if (values?.currency?.length === 0) {
        ctx.addIssue({
          code: "custom",
          error: "Please enter currency.",
          path: ["currency"],
        });
      } else if (!/^[A-Z]{3}$/.test(values.currency!)) {
        ctx.addIssue({
          code: "custom",
          error: "Currency must be 3 uppercase letters.",
          path: ["currency"],
        });
      }

      values.tickets.forEach((ticket, index) => {
        if (!ticket.price) {
          ctx.addIssue({
            code: "custom",
            error: "Please enter ticket price.",
            path: ["tickets", index, "price"],
          });
        } else if (ticket.price.length === 0) {
          ctx.addIssue({
            code: "custom",
            error: "Please enter ticket price.",
            path: ["tickets", index, "price"],
          });
        } else if (isNaN(Number(ticket.price))) {
          ctx.addIssue({
            code: "custom",
            error: "Ticket price must be number.",
            path: ["tickets", index, "price"],
          });
        } else if (Number(ticket.price) < 0) {
          ctx.addIssue({
            code: "custom",
            error: "Ticket price must not be less than 0.",
            path: ["tickets", index, "price"],
          });
        }

        if (!ticket.bookingFee) {
          ctx.addIssue({
            code: "custom",
            error: "Please enter ticket booking fee.",
            path: ["tickets", index, "bookingFee"],
          });
        } else if (ticket.bookingFee.length === 0) {
          ctx.addIssue({
            code: "custom",
            error: "Please enter ticket booking fee.",
            path: ["tickets", index, "bookingFee"],
          });
        } else if (isNaN(Number(ticket.bookingFee))) {
          ctx.addIssue({
            code: "custom",
            error: "Ticket booking fee must be number.",
            path: ["tickets", index, "bookingFee"],
          });
        } else if (Number(ticket.bookingFee) < 0) {
          ctx.addIssue({
            code: "custom",
            error: "Ticket booking fee must not be less than 0.",
            path: ["tickets", index, "bookingFee"],
          });
        }

        if (ticket.isLimited === "yes") {
          if (!ticket.total) {
            ctx.addIssue({
              code: "custom",
              error: "Please enter number of tickets.",
              path: ["tickets", index, "total"],
            });
          } else if (ticket.total.length === 0) {
            ctx.addIssue({
              code: "custom",
              error: "Please enter number of tickets.",
              path: ["tickets", index, "total"],
            });
          } else if (isNaN(Number(ticket.total))) {
            ctx.addIssue({
              code: "custom",
              error: "Ticket total must be number.",
              path: ["tickets", index, "total"],
            });
          } else if (Number(ticket.total) < 0) {
            ctx.addIssue({
              code: "custom",
              error: "Ticket total must not be less than 0.",
              path: ["tickets", index, "total"],
            });
          } else if (
            ticket.sold &&
            Number(ticket.total) < Number(ticket.sold)
          ) {
            ctx.addIssue({
              code: "custom",
              error: `Total cannot be less than ${ticket.sold} (already sold).`,
              path: ["tickets", index, "total"],
            });
          }
        }
      });
    }

    if (values.allowCustomPrice === "yes") {
      const fields = [
        { value: values.customPriceAmount1, path: "customPriceAmount1" },
        { value: values.customPriceAmount2, path: "customPriceAmount2" },
        { value: values.customPriceAmount3, path: "customPriceAmount3" },
      ];
      for (const { value, path } of fields) {
        if (!value || value.trim().length === 0) {
          ctx.addIssue({
            code: "custom",
            error: "Please enter a custom price amount.",
            path: [path],
          });
        } else if (isNaN(Number(value)) || Number(value) < 0) {
          ctx.addIssue({
            code: "custom",
            error: "Amount must be a valid non-negative number.",
            path: [path],
          });
        }
      }
    }

    if (values.isExternalEvent === "yes") {
      if (!values.redirectLink) {
        ctx.addIssue({
          code: "custom",
          error: "Please enter redirect link.",
          path: ["redirectLink"],
        });
      } else if (values.redirectLink.length === 0) {
        ctx.addIssue({
          code: "custom",
          error: "Please enter redirect link.",
          path: ["redirectLink"],
        });
      } else if (
        !/^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[^\s]*)?$/.test(
          values.redirectLink,
        )
      ) {
        ctx.addIssue({
          code: "custom",
          error: "Please enter a valid url.",
          path: ["redirectLink"],
        });
      }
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
        error: "Please add at least one ticket to proceed.",
      },
    ),
  customer: z.object({
    name: z.string().trim().nonempty({
      error: "Please enter full name.",
    }),
    email: z
      .string()
      .trim()
      .nonempty({
        error: "Please enter email address.",
      })
      .refine(
        (value) =>
          value.match(
            /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-\.]*)[a-z0-9_+-]@([a-z0-9][a-z0-9\-]*\.)+[a-z]{2,}$/i,
          ),
        {
          error: "Please enter a valid email address.",
        },
      ),
    phone: z
      .string()
      .nonempty({
        error: "Please enter phone number.",
      })
      .refine((value) => isValidPhoneNumber(value), {
        error: "Please enter a valid phone number.",
      }),
  }),
  paymentMethod: z.string({}).trim().nonempty({
    error: "Please select payment method.",
  }),
});

type EventBookingFormValues = z.infer<typeof eventBookingFormSchema>;

export {
  eventFormSchema,
  type EventFormValues,
  eventBookingFormSchema,
  type EventBookingFormValues,
};
