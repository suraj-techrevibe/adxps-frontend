"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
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
} from "@workspace/ui/components/form";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@workspace/ui/components/alert";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import { Input } from "@workspace/ui/components/input";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { Spinner } from "@workspace/ui/components/spinner";
import { Checkbox } from "@workspace/ui/components/checkbox";
import { Textarea } from "@workspace/ui/components/textarea";
import { PhoneInput } from "@workspace/ui/components/phone-input";

import {
  taxExpertBookingFormSchema,
  TaxExpertBookingFormValues,
} from "@/schemas/expert-booking-form";
import { useAppSelector } from "@/hooks/use-app-selector";
import { extractName } from "@workspace/utils/extract-name";
import { useCreateTaxExpertBookingMutation } from "@/store/api/taxation-api";
import { australianStateOptions } from "@/constants/australian-state-options";

export function ExpertBookingForm() {
  const [isFormSubmitted, setIsFormSubmitted] = React.useState<boolean>(false);

  const profile = useAppSelector((state) => state.profile.info);

  const [createTaxExpertBooking, { isLoading: isFormSubmitting }] =
    useCreateTaxExpertBookingMutation();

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

      await createTaxExpertBooking(payload).unwrap();
      toast.success("Form has been submitted successfully.");
      form.reset();
      setIsFormSubmitted(true);
    } catch {
      toast.error("Failed to book an expert.");
    }
  }

  React.useEffect(() => {
    if (profile) {
      const { firstName, lastName } = extractName(profile.name);

      form.setValue("firstName", firstName);
      form.setValue("lastName", lastName);
      form.setValue("email", profile.email);
      form.setValue("phone", profile.phone);
    }
  }, [profile, form]);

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

        <Link prefetch={false} href="/">
          <Button>Go to home</Button>
        </Link>
      </section>
    );
  }

  return (
    <>
      <Alert className="shadow-sm">
        <AlertTitle>Welcome!</AlertTitle>
        <AlertDescription>
          Please fill in these basic details, and one of our registered tax
          experts will get back to you or call you shortly.
        </AlertDescription>
      </Alert>

      <Alert className="shadow-sm">
        <AlertTitle>Service Charge Reminder</AlertTitle>
        <AlertDescription className="block">
          Please note that the service you are want to book has a separate fee.
          Before filling the form, review our service charges{" "}
          <Link prefetch={false} href="/pricing" className="underline">
            here
          </Link>
          .
        </AlertDescription>
      </Alert>

      <Image
        src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNl3hw4Ea257OyEiRKspv3PwbNfGLdHzQmuoJW"
        alt="banner"
        width={480}
        height={480}
        className="w-full h-auto object-cover rounded-lg border shadow-sm"
      />

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleBookTaxExpert)}>
          <Card>
            <CardHeader>
              <CardTitle>
                Get a callback from our registered tax agent
              </CardTitle>
              <CardDescription>
                Enter your details below and we’ll contact you soon.
              </CardDescription>
            </CardHeader>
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
                      <PhoneInput
                        value={field.value}
                        onChange={field.onChange}
                        placeholder="Enter phone number"
                        defaultCountry="AU"
                        className="w-full"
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
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select state" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {australianStateOptions.map((option) => {
                          return (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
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
                    <FormLabel className="block">
                      I hereby acknowledge and agree to all the{" "}
                      <Link
                        prefetch={false}
                        href="/terms-of-service"
                        className="text-primary hover:underline"
                      >
                        terms of service
                      </Link>{" "}
                      as well as the{" "}
                      <Link
                        prefetch={false}
                        href="/privacy-policy"
                        className="text-primary hover:underline"
                      >
                        privacy policy
                      </Link>
                      .
                    </FormLabel>
                  </FormItem>
                )}
              />
            </CardContent>

            <CardFooter className="flex justify-end">
              <Button
                type="submit"
                disabled={isFormSubmitting}
                className="min-w-24"
              >
                {isFormSubmitting ? <Spinner /> : "Submit"}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </Form>

      <Card>
        <CardContent className="flex flex-col gap-2 text-sm">
          <p>
            Are you planning to or have already enrolled in a course in
            Australia that will run for six months or more? If the answer is
            &apos;Yes&apos;, you will be regarded as an Australian resident for
            tax purposes.
          </p>
          <p>What this means for you:</p>
          <ul className="list-disc ml-4">
            <li>You will pay tax on what you earn in Australia</li>
            <li>
              The payment rate would be the same as the Australian residents
            </li>
            <li>
              You will be entitled to benefits based on the Australian tax
              system. The benefits may include a tax-free threshold (depending
              on the duration of your stay with the financial year), tax
              offsets, lower tax rates than a foreign resident
            </li>
          </ul>
          <p>
            For tax return purposes, Australian students have to declare their
            income earned both in Australia and internationally. Slightly
            different rules apply to international students living in Australia
            on a temporary visa.
          </p>
          <p>
            If you&apos;re a temporary resident, most of your foreign income is
            not taxed in Australia, and you don&apos;t declare it on your
            Australian tax return. You only declare income you derive in
            Australia, plus any income you earn from employment or services
            performed overseas while you are a temporary resident of Australia.
          </p>
          <p>
            When it comes to lodging your Tax Returns in Australia, you will
            need to consider your income from all sources and expenses which you
            may claim as deductions.
          </p>
          <p>
            Based on this information, the ATO will determine whether you are
            eligible for a tax refund or need to pay extra taxes. The current
            COVID 19 pandemic may have impacted your income, or you may be
            entitled to other deductions.
          </p>
          <p>
            We have a tax team headed by an experienced Registered Tax Agent. We
            have a &apos;Same Day Lodgement&apos; promise and service rated
            excellent by our previous clients.
          </p>
          <p>
            Our agent will carefully assess all your income and expenses
            documents before lodging the application with the ATO. So, you can
            rest assured while our team manages this process for you.
          </p>
        </CardContent>
      </Card>
    </>
  );
}
