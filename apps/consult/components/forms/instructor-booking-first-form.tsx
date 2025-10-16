import React from "react";
import { SparklesIcon } from "lucide-react";
import { useFormContext } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@workspace/ui/components/alert";
import {
  RadioGroup,
  RadioGroupItem,
} from "@workspace/ui/components/radio-group";

import { classTypes } from "@/constants/class-types";
import { InstructorBookingFormValues } from "@/schemas/instructor-booking-form";

export function InstructorBookingFirstForm() {
  const form = useFormContext<InstructorBookingFormValues>();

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
              <RadioGroup
                onValueChange={field.onChange}
                defaultValue={field.value}
                className="flex flex-col gap-2"
              >
                {classTypes.map((item) => (
                  <label
                    key={item.id}
                    htmlFor={item.id}
                    className="[&:has([data-state=checked])]:border-ring [&:has([data-state=checked])]:bg-primary/5 flex items-center gap-4 rounded-lg border p-4 group"
                  >
                    <RadioGroupItem
                      id={item.id}
                      value={item.title}
                      aria-label={item.title}
                    />

                    <div className="flex flex-col gap-3 items-start">
                      <div className="text-left space-y-1">
                        <p className="font-semibold">{item.title}</p>
                        <p className="text-muted-foreground text-sm leading-snug text-balance">
                          {item.duration} &middot; {item.price}
                        </p>
                      </div>

                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </label>
                ))}
              </RadioGroup>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
