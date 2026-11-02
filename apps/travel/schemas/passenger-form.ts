import { z } from "zod";

const passengerFormSchema = z.object({
  adults: z
    .object({
      fullName: z.string().nonempty({
        message: "Please enter full name.",
      }),
    })
    .array(),
  children: z.array(
    z.object({
      fullName: z.string().nonempty({
        message: "Please enter full name.",
      }),
    })
  ),
  infants: z.array(
    z.object({
      fullName: z.string().nonempty({
        message: "Please enter full name.",
      }),
    })
  ),
});

type PassengerFormValues = z.infer<typeof passengerFormSchema>;

export { passengerFormSchema, type PassengerFormValues };
