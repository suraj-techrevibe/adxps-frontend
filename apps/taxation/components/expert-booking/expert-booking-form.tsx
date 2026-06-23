"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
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
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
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
import { FieldBox } from "@/components/tax-filing/field-box";

const infoItems = [
  {
    icon: "/icons/01.png",
    text: "Students studying in Australia for 6 months or more may be treated as Australian tax residents, giving them access to resident tax rates and potential tax benefits.",
  },
  {
    icon: "/icons/02.png",
    text: "If you're studying in Australia, you may qualify for valuable tax benefits and deductions under the Australian tax system.",
  },
  {
    icon: "/icons/03.png",
    text: "We provide expert tax return services with thorough reviews, fast lodgement, and reliable support every step of the way.",
  },
];

export function ExpertBookingForm() {
  const router = useRouter();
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
      {/* Hero banner */}
      <section className="relative w-full overflow-hidden h-28 sm:h-36 md:h-44">
        <Image
          src="/images/welcome.png"
          alt="Welcome"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12 md:px-24 lg:px-48">
          <p className="text-lg sm:text-xl md:text-2xl font-bold text-white">
            Welcome!
          </p>
          <p className="text-xs sm:text-sm text-white mt-1 max-w-sm">
            Please fill in these basic details, and one of our registered tax
            experts will get back to you or call you shortly.
          </p>
        </div>
      </section>

      {/* Main content */}
      <div
        className="w-full max-w-[80rem] mx-auto px-6 py-8"
        style={{
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      >
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left: form */}
          <div className="flex flex-col gap-4">
            {/* Service charge notice */}
            {/* <div>
              <div className="rounded-lg flex flex-col sm:flex-row sm:items-center gap-3">
                <p className="text-md text-muted-foreground flex-1">
                  Please note that the service you are want to book has a separate
                  fee. Before filling the form, review our service charges
                </p>
              </div>
              <Link prefetch={false} href="/pricing" className="shrink-0">
                <Button size="sm" className="bg-primary text-white text-xs p-4 py-5 rounded-tl-[25px] rounded-br-[25px] rounded-tr-none rounded-bl-none">
                  Service Charge
                </Button>
              </Link>
            </div> */}
            {/* Booking form card */}
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleBookTaxExpert)}>
                <Card className="shadow-sm bg-[#FFEDCF]/30">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">
                      Get a callback from our registered tax agent
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div>
                      <p className="font-semibold text-sm mb-0.5">
                        Personal Information
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Provide your identification and personal information as
                        requested.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FieldBox label="First Name">
                              <FormControl>
                                <Input
                                  placeholder="Enter first name"
                                  {...field}
                                  className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent"
                                />
                              </FormControl>
                            </FieldBox>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FieldBox label="Last Name">
                              <FormControl>
                                <Input
                                  placeholder="Enter last name"
                                  {...field}
                                  className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent"
                                />
                              </FormControl>
                            </FieldBox>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FieldBox label="Contact Number">
                              <FormControl>
                                <PhoneInput
                                  value={field.value}
                                  onChange={field.onChange}
                                  placeholder="Enter phone number"
                                  defaultCountry="AU"
                                  className="w-full border-0 shadow-none focus-visible:ring-0"
                                />
                              </FormControl>
                            </FieldBox>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FieldBox label="Email">
                              <FormControl>
                                <Input
                                  placeholder="Enter email address"
                                  {...field}
                                  className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent"
                                />
                              </FormControl>
                            </FieldBox>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FieldBox label="City">
                              <FormControl>
                                <Input
                                  placeholder="Enter city"
                                  {...field}
                                  className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent"
                                />
                              </FormControl>
                            </FieldBox>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="state"
                        render={({ field }) => (
                          <FormItem>
                            <FieldBox label="State">
                              <Select
                                onValueChange={field.onChange}
                                value={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger className="w-full border-0 shadow-none p-0 h-auto focus:ring-0 focus-visible:ring-0">
                                    <SelectValue placeholder="Select state" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {australianStateOptions.map((option) => (
                                    <SelectItem
                                      key={option.value}
                                      value={option.value}
                                    >
                                      {option.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </FieldBox>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        name="notes"
                        control={form.control}
                        render={({ field }) => (
                          <FormItem className="col-span-1 sm:col-span-2">
                            <FieldBox label="Message">
                              <FormControl>
                                <Textarea
                                  placeholder="Enter message..."
                                  className="border-0 shadow-none p-0 focus-visible:ring-0 bg-transparent resize-none"
                                  rows={4}
                                  {...field}
                                />
                              </FormControl>
                            </FieldBox>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        name="hasAgreed"
                        control={form.control}
                        render={({ field }) => (
                          <FormItem className="col-span-1 sm:col-span-2 flex items-start gap-3 my-1">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                              />
                            </FormControl>
                            <FormLabel className="block text-xs leading-relaxed">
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
                    </div>
                  </CardContent>

                  <CardFooter className="flex justify-center gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => router.back()}
                      className="min-w-24"
                    >
                      Back
                    </Button>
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
          </div>

          {/* Right: info panel */}
          <div className="flex flex-col gap-6 max-w-md">
            <h2 className="text-4xl font-md text-[#1B2A4A]">
              Student Tax Refund Assistance
            </h2>

            <div className="flex flex-col gap-6">
              {infoItems.map((item) => (
                <div key={item.icon} className="flex gap-4 items-start">
                  <Image
                    src={item.icon}
                    alt=""
                    width={78}
                    height={78}
                  />
                  <p className="text-md text-muted-foreground leading-relaxed pt-2">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
