import React from "react";
import { useFormContext } from "react-hook-form";
import { CircleIcon, SparklesIcon } from "lucide-react";
import * as RadioGroup from "@radix-ui/react-radio-group";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { consultClassTypes } from "@/constants/consult/consult-class-types";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ConsultInstructorBookingFormValues } from "@/schemas/consult-schema";

export function ConsultInstructorBookingFirstForm() {
  const form = useFormContext<ConsultInstructorBookingFormValues>();

  return (
    <div className="grid grid-cols-1 gap-6 w-full">
      <Alert>
        <SparklesIcon />
        <AlertTitle>Kickstart Your First Demo Class for Free!</AlertTitle>
        <AlertDescription>
          Meet with our experienced PTE/NAATI Instructor at no charge for your
          first session.
        </AlertDescription>
      </Alert>

      <FormField
        control={form.control}
        name="appointmentType"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Select an appointment type</FormLabel>
            <FormControl>
              <RadioGroup.Root
                onValueChange={field.onChange}
                defaultValue={field.value}
                className="flex flex-col gap-2"
              >
                {consultClassTypes.map((item, index) => (
                  <RadioGroup.Item
                    key={index}
                    value={item.title}
                    className="data-[state=checked]:border-ring data-[state=checked]:bg-primary/5 flex items-center gap-4 rounded-lg border p-4 group"
                  >
                    <div className="size-4 border border-input rounded-full relative group-data-[state=checked]:border-primary">
                      <CircleIcon className="fill-primary text-primary absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 group-data-[state=unchecked]:hidden" />
                    </div>

                    <div className="flex flex-col gap-3 items-start">
                      <div className="text-left">
                        <p className="font-semibold">{item.title}</p>
                        <p className="text-muted-foreground text-sm leading-snug text-balance">
                          {item.duration} &middot; {item.price}
                        </p>
                      </div>

                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </RadioGroup.Item>
                ))}
              </RadioGroup.Root>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
