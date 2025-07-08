"use client";

import React from "react";
import { useFieldArray, useFormContext } from "react-hook-form";

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { TravelPackageBookingFormValues } from "@/schemas/travel-schema";

export function UpdateFlightPassengerDialog() {
  const form = useFormContext<TravelPackageBookingFormValues>();

  const {
    fields: adultFields,
    append: adultAppend,
    remove: adultRemove,
  } = useFieldArray({
    name: "passengers.adults",
    control: form.control,
  });
  const {
    fields: childrenFields,
    append: childrenAppend,
    remove: childrenRemove,
  } = useFieldArray({
    name: "passengers.children",
    control: form.control,
  });
  const {
    fields: infantFields,
    append: infantAppend,
    remove: infantRemove,
  } = useFieldArray({
    name: "passengers.infants",
    control: form.control,
  });

  return (
    <Dialog>
      <FormField
        control={form.control}
        name="passengers"
        render={() => (
          <FormItem className="w-full">
            <FormLabel>Passengers</FormLabel>
            <FormControl>
              <DialogTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full pl-3 text-left font-normal hover:bg-background text-foreground hover:text-foreground justify-start"
                >
                  {form.watch("passengers.adults").length} Adults,{" "}
                  {form.watch("passengers.children").length} Children,{" "}
                  {form.watch("passengers.infants").length} Infants
                </Button>
              </DialogTrigger>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Passengers</DialogTitle>
          <DialogDescription>
            Specify the complete list of passengers by providing details for
            adults, children, and infants.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-72">
          <div className="grid gap-4 pr-3">
            <div className="space-y-2">
              <div className="flex flex-col gap-0.5">
                <FormLabel>Total adults</FormLabel>
                <FormDescription>
                  List all other adults excluding yourself
                </FormDescription>
              </div>

              {adultFields.map((field, index) => (
                <FormField
                  control={form.control}
                  key={field.id}
                  name={`passengers.adults.${index}.fullName`}
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          {...field}
                          className="w-full"
                          placeholder="Enter full name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}

              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => adultAppend({ fullName: "" })}
                >
                  Add
                </Button>
                {
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className={`${adultFields.length < 1 && "sr-only"}`}
                    onClick={() => adultRemove(adultFields.length - 1)}
                  >
                    Remove
                  </Button>
                }
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex flex-col gap-0.5">
                <FormLabel>Total children</FormLabel>
                <FormDescription>
                  List children aged 2–11, if there are any
                </FormDescription>
              </div>

              {childrenFields.map((field, index) => (
                <FormField
                  control={form.control}
                  key={field.id}
                  name={`passengers.children.${index}.fullName`}
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          {...field}
                          className="w-full"
                          placeholder="Enter full name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}

              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => childrenAppend({ fullName: "" })}
                >
                  Add
                </Button>
                {
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className={`${childrenFields.length < 1 && "sr-only"}`}
                    onClick={() => childrenRemove(adultFields.length - 1)}
                  >
                    Remove
                  </Button>
                }
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex flex-col gap-0.5">
                <FormLabel>Total infants</FormLabel>
                <FormDescription>
                  List infants aged under 2 years, if there are any
                </FormDescription>
              </div>

              {infantFields.map((field, index) => (
                <FormField
                  control={form.control}
                  key={field.id}
                  name={`passengers.infants.${index}.fullName`}
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          {...field}
                          className="w-full"
                          placeholder="Enter full name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}

              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => infantAppend({ fullName: "" })}
                >
                  Add
                </Button>
                {
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className={`${infantFields.length < 1 && "sr-only"}`}
                    onClick={() => infantRemove(adultFields.length - 1)}
                  >
                    Remove
                  </Button>
                }
              </div>
            </div>
          </div>
        </ScrollArea>

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
