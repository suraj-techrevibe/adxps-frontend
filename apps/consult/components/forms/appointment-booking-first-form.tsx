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

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/tabs";
import { appointmentTypes } from "@/constants/appointment-types";
import { AppointmentBookingFormValues } from "@/schemas/appointment-booking-form";

export function AppointmentBookingFirstForm() {
  const form = useFormContext<AppointmentBookingFormValues>();

  return (
    <div className="grid grid-cols-1 gap-6 w-full">
      <Alert>
        <SparklesIcon />
        <AlertTitle>Kickstart Your Study Plans for Free!</AlertTitle>
        <AlertDescription>
          Meet with our experienced Education Counsellor at no charge for your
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
              <Tabs defaultValue="migration" className="w-full">
                <TabsList className="w-full">
                  <TabsTrigger value="migration">Migration</TabsTrigger>
                  <TabsTrigger value="education">Education</TabsTrigger>
                </TabsList>

                <TabsContent value="migration">
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    {appointmentTypes
                      .filter((i) => i.category === "migration")
                      .map((item) => (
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
                </TabsContent>

                <TabsContent value="education">
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    {appointmentTypes
                      .filter((i) => i.category === "education")
                      .map((item) => (
                        <label
                          key={item.id}
                          htmlFor={item.id}
                          className="[&:has([data-state=checked])]:border-ring [&:has([data-state=checked])]:bg-primary/5 flex items-center gap-4 rounded-lg border p-4 group"
                        >
                          <RadioGroupItem
                            id={item.id}
                            value={item.id}
                            aria-label={item.id}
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
                </TabsContent>
              </Tabs>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
