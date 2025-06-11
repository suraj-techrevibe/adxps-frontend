"use client";

import React from "react";
import Link from "next/link";
import { useFieldArray, useFormContext } from "react-hook-form";

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { FlightBookingFormValues } from "@/schemas/travel-schema";

export function FlightBookingThirdForm() {
  const form = useFormContext<FlightBookingFormValues>();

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
    <div className="grid grid-cols-1 gap-4">
      <div className="space-y-2">
        <div className="flex flex-col gap-0.5">
          <FormLabel>Total Adults</FormLabel>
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
          <FormLabel>Total Children</FormLabel>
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
          <FormLabel>Total Infants</FormLabel>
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

      <FormField
        name="notes"
        control={form.control}
        render={({ field }) => (
          <FormItem>
            <FormLabel>
              Do you have any additional notes or comments regarding your income
              taxes for us?
            </FormLabel>
            <FormControl>
              <Textarea
                placeholder="Enter notes"
                className="resize-none"
                rows={5}
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        name="hasAgreed"
        control={form.control}
        render={({ field }) => (
          <FormItem className="flex items-start gap-4 my-2">
            <FormControl>
              <Checkbox
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </FormControl>
            <FormLabel className="block">
              I hereby acknowledge and agree to all the{" "}
              <Link
                href="/travel/terms-of-service"
                className="text-primary hover:underline"
              >
                terms of service
              </Link>{" "}
              as well as the{" "}
              <Link
                href="/travel/privacy-policy"
                className="text-primary hover:underline"
              >
                privacy policy
              </Link>
              .
            </FormLabel>
          </FormItem>
        )}
      />
    </div>
  );
}
