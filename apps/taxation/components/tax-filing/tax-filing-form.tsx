"use client";

import Image from "next/image";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PartyPopperIcon,
} from "lucide-react";
import React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { format } from "date-fns";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Form } from "@workspace/ui/components/form";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { Spinner } from "@workspace/ui/components/spinner";
import { Tabs, TabsContent } from "@workspace/ui/components/tabs";
import { Card, CardContent, CardFooter } from "@workspace/ui/components/card";
import { TaxFilingFirstForm } from "@/components/tax-filing/tax-filing-first-form";
import { TaxFilingThirdForm } from "@/components/tax-filing/tax-filing-third-form";
import { TaxFilingSecondForm } from "@/components/tax-filing/tax-filing-second-form";

import {
  taxFilingFormSchema,
  TaxFilingFormValues,
} from "@/schemas/tax-filing-form";
import { VisaStatusEnum } from "@workspace/types/shared";
import { useAppSelector } from "@/hooks/use-app-selector";
import { extractName } from "@workspace/utils/extract-name";
import { TaxFilingCreatePayload } from "@workspace/types/taxation";
import {
  useCreateTaxFilingMutation,
  useCreateTaxFilingCheckoutMutation,
} from "@/store/api/taxation-api";

export function TaxFilingForm() {
  const [activeTab, setActiveTab] = React.useState<string>("first");

  const profile = useAppSelector((state) => state.profile.info);
  const router = useRouter();
  const searchParams = useSearchParams();

  const [createTaxFiling, { isLoading: isFormSubmitting }] =
    useCreateTaxFilingMutation();
  const [createTaxFilingCheckout, { isLoading: isRedirectingToStripe }] =
    useCreateTaxFilingCheckoutMutation();

  const paymentSuccess = searchParams.get("payment") === "success";
  const paymentCancelled = searchParams.get("payment") === "cancelled";

  const form = useForm<TaxFilingFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(taxFilingFormSchema),
    defaultValues: {
      title: "",
      firstName: "",
      middleName: "",
      lastName: "",
      dateOfBirth: null,
      gender: "",
      address: {
        streetAddress: "",
        city: "",
        state: "",
        postalCode: "",
      },
      email: "",
      phone: "",
      visaStatus: "",
      hasMedicare: "",
      workPosition: "",
      taxFileNumber: "",
      numberOfJobsOnTax: "",
      abn: {
        hasIncomeOnABN: "",
        abnNumber: "",
        incomeOnABN: "",
        totalClaimableExpenses: "",
      },
      shareMarket: {
        hasShareMarketTrade: "",
        incomeOnShareMarket: "",
      },
      spouse: {
        hasSpouseForFullYear: "",
        firstName: "",
        lastName: "",
        dateOfBirth: null,
        numberOfChildren: "",
        taxFileNumber: "",
        hasResidency: "",
        taxableIncome: "",
      },
      bank: {
        accountHolderName: "",
        bsbNumber: "",
        accountNumber: "",
        bankName: "",
      },
      identificationDoc: {
        files: [],
        asset: undefined,
      },
      notes: "",
      hasAgreed: false,
    },
  });

  async function handleFileTax() {
    try {
      const formValues = form.getValues();

      const payload: TaxFilingCreatePayload = {
        title: formValues.title!,
        firstName: formValues.firstName!,
        ...(formValues.middleName?.length && {
          middleName: formValues.middleName,
        }),
        lastName: formValues.lastName!,
        dateOfBirth: formValues.dateOfBirth
          ? format(formValues.dateOfBirth, "dd/MM/yyyy")
          : "",
        gender: formValues.gender!,
        address: formValues.address!,
        email: formValues.email!,
        phone: formValues.phone!,
        visaStatus: formValues.visaStatus!,
        ...(formValues.visaStatus &&
          [
            VisaStatusEnum.Citizenship,
            VisaStatusEnum.PermanentResidentVisa,
          ].includes(formValues.visaStatus as VisaStatusEnum) && {
          hasMedicare: formValues.hasMedicare === "yes",
        }),
        workPosition: formValues.workPosition!,
        taxFileNumber: formValues.taxFileNumber!,
        numberOfJobsOnTax: parseInt(formValues.numberOfJobsOnTax!),
        abn:
          formValues.abn?.hasIncomeOnABN === "yes"
            ? {
              hasIncomeOnABN: true,
              abnNumber: formValues.abn.abnNumber,
              incomeOnABN: Number(formValues.abn.incomeOnABN),
              ...(!!formValues.abn.totalClaimableExpenses?.length && {
                totalClaimableExpenses: Number(
                  formValues.abn.totalClaimableExpenses
                ),
              }),
            }
            : { hasIncomeOnABN: false },
        shareMarket:
          formValues.shareMarket?.hasShareMarketTrade === "yes"
            ? {
              hasShareMarketTrade: true,
              incomeOnShareMarket: Number(
                formValues.shareMarket.incomeOnShareMarket
              ),
            }
            : { hasShareMarketTrade: false },
        spouse:
          formValues.spouse?.hasSpouseForFullYear === "yes"
            ? {
              hasSpouseForFullYear: true,
              firstName: formValues.spouse.firstName,
              lastName: formValues.spouse.lastName,
              dateOfBirth: formValues.spouse.dateOfBirth?.toISOString(),
              numberOfChildren: parseInt(formValues.spouse.numberOfChildren),
              taxFileNumber: formValues.spouse.taxFileNumber,
              hasResidency: formValues.spouse.hasResidency === "yes",
              taxableIncome: Number(formValues.spouse.taxableIncome),
            }
            : { hasSpouseForFullYear: false },
        bank: formValues.bank!,
        identificationDoc: formValues.identificationDoc?.asset ?? "",
        ...(!!formValues.notes?.length && { notes: formValues.notes }),
        hasAgreed: formValues.hasAgreed!,
      };

      const filing = await createTaxFiling(payload).unwrap();
      form.reset();
      setActiveTab("first");

      const successUrl = `${window.location.origin}/file-tax?payment=success`;
      const cancelUrl = `${window.location.origin}/file-tax?payment=cancelled`;

      const { url } = await createTaxFilingCheckout({
        filingId: filing.id,
        successUrl,
        cancelUrl,
      }).unwrap();

      window.location.href = url;
    } catch {
      toast.error("Failed to file tax.");
    }
  }

  function handleBackButton() {
    switch (activeTab) {
      case "second":
        setActiveTab("first");
        break;

      case "third":
        setActiveTab("second");
        break;

      default:
        break;
    }
  }

  async function handleNextButton() {
    switch (activeTab) {
      case "first": {
        const isFirstFormValid = await form.trigger([
          "title",
          "firstName",
          "middleName",
          "lastName",
          "dateOfBirth",
          "gender",
          "address",
          "phone",
          "email",
        ]);
        if (isFirstFormValid) {
          setActiveTab("second");
        }
        break;
      }

      case "second": {
        const isSecondFormValid = await form.trigger([
          "visaStatus",
          "hasMedicare",
          "workPosition",
          "taxFileNumber",
          "numberOfJobsOnTax",
          "abn",
          "shareMarket",
          "spouse",
        ]);
        if (isSecondFormValid) {
          setActiveTab("third");
        }
        break;
      }

      case "third": {
        const isThirdFromValid = await form.trigger([
          "bank",
          "identificationDoc",
          "notes",
          "hasAgreed",
        ]);
        if (isThirdFromValid) {
          handleFileTax();
        }
        break;
      }

      default:
        break;
    }
  }

  React.useEffect(() => {
    if (profile) {
      const { firstName, middleName, lastName } = extractName(profile.name);

      form.setValue("firstName", firstName);
      form.setValue("middleName", middleName);
      form.setValue("lastName", lastName);
      form.setValue("email", profile.email);
      form.setValue("phone", profile.phone);
    }
  }, [profile, form]);

  if (paymentSuccess) {
    return (
      <section className="text-center max-w-2xl mx-auto flex flex-col gap-4 items-center justify-center h-96">
        <PartyPopperIcon className="w-10 h-10" />

        <h2 className="text-4xl font-black">Payment Successful</h2>

        <div className="flex flex-col gap-1">
          <p className="text-sm text-muted-foreground">
            Your tax return has been successfully submitted and payment received.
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

  if (paymentCancelled) {
    return (
      <section className="text-center max-w-2xl mx-auto flex flex-col gap-4 items-center justify-center h-96">
        <h2 className="text-4xl font-black">Payment Cancelled</h2>

        <div className="flex flex-col gap-1">
          <p className="text-sm text-muted-foreground">
            Your tax return has been saved, but the payment was not completed.
            You can submit a new filing to try again.
          </p>
        </div>

        <Button onClick={() => router.push("/file-tax")}>
          Try Again
        </Button>
      </section>
    );
  }

  return (
    <>
      <section className="relative w-full overflow-hidden h-28 sm:h-36 md:h-44">
        <Image
          src="/images/welcome.png"
          alt="Welcome"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12 md:px-24 lg:px-48">
          <p className="text-lg sm:text-xl md:text-2xl font-bold text-white">File Your Tax</p>
          <p className="text-xs sm:text-sm text-white mt-1 ">
            Let&apos;s get started with a few questions to help us file your taxes smoothly!
          </p>
        </div>

      </section>



      <Form {...form}>
        <form
          className="py-8 px-4"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6), rgba(255,255,255,0.6)), url('/images/contactBg.png')",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
          }}
        >
          <div className="flex flex-col justify-center px-6 sm:px-12 md:px-24 lg:px-48 mb-8 gap-4">
            <div className="rounded-lg flex flex-col sm:flex-row sm:items-center gap-3">
              <p className="text-md text-muted-foreground flex-1">
                Please note that the service you are want to book has a separate
                fee. Before filling the form, review our service charges
              </p>
            </div>
            <Link prefetch={false} href="/pricing" className="self-start ">
              <Button size="sm" className="bg-primary cursor-pointer text-white text-xs p-4 py-5
                 rounded-tl-[25px] rounded-br-[25px] rounded-tr-none rounded-bl-none">
                Service Charge
              </Button>
            </Link>
          </div>
          <Card className="max-w-4xl mx-auto bg-[#E4E7E9]/15">
            <CardContent>
              <Tabs value={activeTab} className="w-full">
                <TabsContent value="first">
                  <TaxFilingFirstForm />
                </TabsContent>

                <TabsContent value="second">
                  <TaxFilingSecondForm />
                </TabsContent>

                <TabsContent value="third">
                  <TaxFilingThirdForm />
                </TabsContent>
              </Tabs>
            </CardContent>

            <CardFooter className="flex justify-between">
              <Button
                type="button"
                variant="outline"
                disabled={activeTab === "first" || isFormSubmitting}
                onClick={handleBackButton}
                className="min-w-24"
              >
                <ChevronLeftIcon className="w-4 h-4" />
                Back
              </Button>
              <Button
                type="button"
                disabled={isFormSubmitting || isRedirectingToStripe}
                onClick={handleNextButton}
                className="min-w-24"
              >
                {isFormSubmitting || isRedirectingToStripe ? (
                  <Spinner />
                ) : (
                  <>
                    {activeTab === "third" ? "Submit" : "Next"}
                    <ChevronRightIcon className="w-4 h-4" />
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </Form>
    </>
  );
}
