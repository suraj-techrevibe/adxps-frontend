"use client";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PartyPopperIcon,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { format } from "date-fns";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  taxFilingFormSchema,
  TaxFilingFormValues,
} from "@/schemas/taxation-schema";
import { Form } from "@/components/ui/form";
import { VisaStatusEnum } from "@/types/shared";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/shared/icons";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { TaxFilingCreatePayload } from "@/types/taxation";
import { createTaxFiling } from "@/services/taxation-service";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { TaxFilingFirstForm } from "@/components/taxation/tax-filing-first-form";
import { TaxFilingThirdForm } from "@/components/taxation/tax-filing-third-form";
import { TaxFilingSecondForm } from "@/components/taxation/tax-filing-second-form";

export function TaxFilingForm() {
  const [activeTab, setActiveTab] = useState<string>("first");
  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
  const [isFormSubmitting, setIsFormSubmitting] = useState<boolean>(false);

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
      paymentDoc: {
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
          ? format(formValues.dateOfBirth, "yyyy-MM-dd")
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
        identificationDoc: formValues.identificationDoc?.asset?.url ?? "",
        paymentDoc: formValues.paymentDoc?.asset?.url ?? "",
        ...(!!formValues.notes?.length && { notes: formValues.notes }),
        hasAgreed: formValues.hasAgreed!,
      };

      setIsFormSubmitting(true);
      await createTaxFiling(payload);
      toast.success("Form has been submitted successfully.");
      form.reset();
      setActiveTab("first");
      setIsFormSubmitted(true);
    } catch (error) {
      console.log(error);
      toast.error("Failed to file tax.");
    } finally {
      setIsFormSubmitting(false);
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
      case "first":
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

      case "second":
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

      case "third":
        const isThirdFromValid = await form.trigger([
          "bank",
          "identificationDoc",
          "paymentDoc",
          "notes",
          "hasAgreed",
        ]);
        if (isThirdFromValid) {
          handleFileTax();
        }
        break;

      default:
        break;
    }
  }

  if (isFormSubmitted) {
    return (
      <section className="text-center max-w-2xl mx-auto flex flex-col gap-4 items-center justify-center h-96">
        <PartyPopperIcon className="w-10 h-10" />

        <h2 className="text-4xl font-black">Congratulations</h2>

        <div className="flex flex-col gap-1">
          <p className="text-sm text-muted-foreground">
            Your tax return has been successfully submitted. You&apos;ve taken
            an important step toward staying financially organized and
            compliant.
          </p>
          <p className="text-sm text-muted-foreground">
            Please check your email for a confirmation receipt and other steps.
          </p>
        </div>

        <Link prefetch={false} href="/taxation">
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
            Let&apos;s get started with a few questions to help us file your
            taxes smoothly!
          </AlertDescription>
        </Alert>
      </section>

      <Form {...form}>
        <form className="flex flex-col gap-6">
          <Card>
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
                className="w-24"
              >
                <ChevronLeftIcon className="w-4 h-4" />
                Back
              </Button>
              <Button
                type="button"
                disabled={isFormSubmitting}
                onClick={handleNextButton}
                className="w-24"
              >
                {isFormSubmitting ? (
                  <Icons.spinner className="w-4 h-4 animate-spin" />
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
