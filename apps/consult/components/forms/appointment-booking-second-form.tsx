"use client";

import React from "react";
import { useFormContext } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@workspace/ui/components/form";
import { Button } from "@workspace/ui/components/button";
import { Calendar } from "@workspace/ui/components/calendar";
import { Card, CardContent, CardFooter } from "@workspace/ui/components/card";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@workspace/ui/components/tooltip";
import { AppointmentBookingFormValues } from "@/schemas/appointment-booking-form";

export function AppointmentBookingSecondForm() {
  const form = useFormContext<AppointmentBookingFormValues>();

  const timeSlots = React.useMemo(
    () =>
      Array.from({ length: 33 }, (_, i) => {
        const totalMinutes = i * 15;
        const hour = Math.floor(totalMinutes / 60) + 10;
        const minute = totalMinutes % 60;
        return `${hour.toString().padStart(2, "0")}:${minute
          .toString()
          .padStart(2, "0")}`;
      }),
    []
  );

  return (
    <div className="grid grid-cols-1 w-full">
      <FormField
        control={form.control}
        name="scheduledAt"
        render={({ field, fieldState }) => (
          <FormItem>
            <FormLabel>Select appointment date</FormLabel>
            <FormControl>
              <Card className="gap-0 p-0">
                <CardContent className="relative p-0 md:pr-48">
                  <div className="p-6">
                    <Calendar
                      mode="single"
                      selected={field.value.date ?? undefined}
                      onSelect={(value) =>
                        field.onChange({
                          ...field.value,
                          date: value,
                        })
                      }
                      defaultMonth={field.value.date ?? undefined}
                      disabled={[{ before: new Date() }, { dayOfWeek: [0, 6] }]}
                      showOutsideDays={false}
                      className="bg-transparent p-0 [--cell-size:--spacing(10)] md:[--cell-size:--spacing(12)]"
                      formatters={{
                        formatWeekdayName: (date) => {
                          return date.toLocaleString("en-US", {
                            weekday: "short",
                          });
                        },
                      }}
                    />
                  </div>
                  <div className="no-scrollbar inset-y-0 right-0 flex max-h-72 w-full scroll-pb-6 flex-col gap-4 overflow-y-auto border-t p-6 md:absolute md:max-h-none md:w-48 md:border-t-0 md:border-l">
                    <div className="grid gap-2">
                      {timeSlots.map((timeSlot) => {
                        const bookedTimeSlots = [
                          "10:00",
                          "10:15",
                          "10:30",
                          "10:45",
                        ];

                        if (bookedTimeSlots.includes(timeSlot)) {
                          return (
                            <Tooltip key={timeSlot}>
                              <TooltipTrigger asChild>
                                <Button
                                  type="button"
                                  variant="outline"
                                  className="w-full shadow-none opacity-50"
                                >
                                  {timeSlot}
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Already booked.</p>
                              </TooltipContent>
                            </Tooltip>
                          );
                        }

                        return (
                          <Button
                            key={timeSlot}
                            type="button"
                            variant={
                              field.value.time === timeSlot
                                ? "default"
                                : "outline"
                            }
                            onClick={() =>
                              field.onChange({
                                ...field.value,
                                time: timeSlot,
                              })
                            }
                            className="w-full shadow-none"
                          >
                            {timeSlot}
                          </Button>
                        );
                      })}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-4 border-t px-6 !py-5 md:flex-row">
                  <div className="text-sm">
                    {field.value.date && field.value.time ? (
                      <>
                        Your appointment is booked for{" "}
                        <span className="font-medium">
                          {field.value.date?.toLocaleDateString("en-US", {
                            weekday: "long",
                            day: "numeric",
                            month: "long",
                          })}{" "}
                        </span>
                        at{" "}
                        <span className="font-medium">{field.value.time}</span>.
                      </>
                    ) : (
                      <>Select a date and time for your appointment.</>
                    )}
                  </div>
                </CardFooter>
              </Card>
            </FormControl>
            {fieldState.error && (
              <p className="text-destructive text-sm">
                Please select date and time.
              </p>
            )}
          </FormItem>
        )}
      />
    </div>
  );
}
