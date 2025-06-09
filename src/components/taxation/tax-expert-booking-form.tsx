"use client";

import Link from "next/link";
import { toast } from "sonner";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { PartyPopperIcon } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  taxExpertBookingFormSchema,
  TaxExpertBookingFormValues,
} from "@/schemas/taxation-schema";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/shared/icons";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { createTaxExpertBooking } from "@/services/taxation-service";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function TaxExpertBookingForm() {
  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
  const [isFormSubmitting, setIsFormSubmitting] = useState<boolean>(false);

  const form = useForm<TaxExpertBookingFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(taxExpertBookingFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      city: "",
      state: "",
      notes: "",
      hasAgreed: false,
    },
  });

  async function handleBookTaxExpert(values: TaxExpertBookingFormValues) {
    try {
      const { notes, ...others } = values;
      const payload = {
        ...others,
        ...(!!notes?.length && { notes }),
      };

      setIsFormSubmitting(true);
      await createTaxExpertBooking(payload);
      toast.success("Form has been submitted successfully.");
      form.reset();
      setIsFormSubmitted(true);
    } catch (error) {
      console.log(error);
      toast.error("Failed to book an expert.");
    } finally {
      setIsFormSubmitting(false);
    }
  }

  if (isFormSubmitted) {
    return (
      <section className="text-center max-w-2xl mx-auto flex flex-col gap-4 items-center justify-center h-96">
        <PartyPopperIcon className="w-10 h-10" />

        <h2 className="text-4xl font-black">Congratulations</h2>

        <div className="flex flex-col gap-1">
          <p className="text-sm text-muted-foreground">
            Your expert booking form has been successfully submitted.
            You&apos;ve taken an important step toward staying financially
            organized and compliant.
          </p>
          <p className="text-sm text-muted-foreground">
            Please check your email for a confirmation receipt and other steps.
          </p>
        </div>

        <Link href="/taxation">
          <Button>Go to home</Button>
        </Link>
      </section>
    );
  }

  return (
    <>
      <section>
        <Alert className="shadow-sm">
          <AlertTitle>Welcome!</AlertTitle>
          <AlertDescription>
            Let&apos;s get started with a few questions to help our tax experts
            understand your situation!
          </AlertDescription>
        </Alert>
      </section>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleBookTaxExpert)}>
          <Card>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>First name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter first name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Last name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter last name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="Enter phone number"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>City</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter city" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="state"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>State</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter state" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                name="notes"
                control={form.control}
                render={({ field }) => (
                  <FormItem className="col-span-1 sm:col-span-2">
                    <FormLabel>Messages</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Enter messages"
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
                  <FormItem className="col-span-1 sm:col-span-2 flex items-start gap-4 my-2">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <FormLabel className="gap-1 flex-wrap">
                      I hereby acknowledge and agree to all the
                      <Link
                        href="/taxation/terms-of-service"
                        className="text-primary hover:underline"
                      >
                        terms of service
                      </Link>
                      as well as the
                      <Link
                        href="/taxation/privacy-policy"
                        className="text-primary hover:underline"
                      >
                        privacy policy.
                      </Link>
                    </FormLabel>
                  </FormItem>
                )}
              />
            </CardContent>

            <CardFooter className="flex justify-end">
              <Button
                type="submit"
                disabled={isFormSubmitting}
                className="w-24"
              >
                {isFormSubmitting ? (
                  <Icons.spinner className="w-4 h-4 animate-spin" />
                ) : (
                  "Submit"
                )}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </Form>
    </>
  );
}
