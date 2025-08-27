"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import {
  eventSearchFormSchema,
  EventSearchFormValues,
} from "@/schemas/event-schema";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function EventSearchForm() {
  const form = useForm<EventSearchFormValues>({
    resolver: zodResolver(eventSearchFormSchema),
    defaultValues: {
      title: "",
      location: "",
    },
  });

  function handleFormSubmit(formValues: EventSearchFormValues) {
    console.log(formValues);
  }

  return (
    <Form {...form}>
      <form
        className="flex flex-col md:flex-row gap-2"
        onSubmit={form.handleSubmit(handleFormSubmit)}
      >
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem className="flex-1">
              <FormControl>
                <Input placeholder="What are you looking for?" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem className="flex-1">
              <FormControl>
                <Input placeholder="Enter location" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="col-span-2">
          Search events
        </Button>
      </form>
    </Form>
  );
}
