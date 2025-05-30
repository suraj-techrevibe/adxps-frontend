"use client";

import { toast } from "sonner";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import {
  TaxReturnCreatePayload,
  taxReturnFormSchema,
  TaxReturnFormValues,
} from "@/schemas/tax-return-schema";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/shared/icons";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { VisaStatusEnum } from "@/schemas/shared-schema";
import { createTaxReturn } from "@/services/tax-return-service";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { TaxReturnFirstForm } from "@/components/tax-return/tax-return-first-form";
import { TaxReturnThirdForm } from "@/components/tax-return/tax-return-third-form";
import { TaxReturnSecondForm } from "@/components/tax-return/tax-return-second-form";

export function TaxReturnForm() {
  const [activeTab, setActiveTab] = useState<string>("first");
  const [isFormSubmitting, setIsFormSubmitting] = useState<boolean>(false);

  const form = useForm<TaxReturnFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(taxReturnFormSchema),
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

  async function handleCreateTaxReturn() {
    try {
      const formValues = form.getValues();

      const payload: TaxReturnCreatePayload = {
        title: formValues.title!,
        firstName: formValues.firstName!,
        ...(formValues.middleName?.length && {
          middleName: formValues.middleName,
        }),
        lastName: formValues.lastName!,
        dateOfBirth: formValues.dateOfBirth?.toISOString()!,
        gender: formValues.gender!,
        address: formValues.address!,
        email: formValues.email!,
        phone: formValues.phone!,
        visaStatus: formValues.visaStatus!,
        ...(formValues.visaStatus &&
          [VisaStatusEnum.Citizen, VisaStatusEnum.PermanentResident].includes(
            formValues.visaStatus as VisaStatusEnum
          ) && { hasMedicare: formValues.hasMedicare === "yes" }),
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
        identificationDoc: formValues.identificationDoc?.asset?.url!,
        paymentDoc: formValues.paymentDoc?.asset?.url!,
        ...(!!formValues.notes?.length && { notes: formValues.notes }),
        hasAgreed: formValues.hasAgreed!,
      };

      setIsFormSubmitting(true);
      await createTaxReturn(payload);
      toast.success("Form has been submitted successfully.");
      form.reset();
    } catch (error) {
      toast.error("Failed to submit form.");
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
          handleCreateTaxReturn();
        }
        break;

      default:
        break;
    }
  }

  return (
    <Form {...form}>
      <form className="flex flex-col gap-6">
        <Card>
          <CardContent>
            <Tabs value={activeTab} className="w-full">
              <TabsContent value="first">
                <TaxReturnFirstForm />
              </TabsContent>

              <TabsContent value="second">
                <TaxReturnSecondForm />
              </TabsContent>

              <TabsContent value="third">
                <TaxReturnThirdForm />
              </TabsContent>
            </Tabs>
          </CardContent>

          <CardFooter className="flex justify-between">
            <Button
              type="button"
              variant="outline"
              disabled={activeTab === "first" || isFormSubmitting}
              onClick={handleBackButton}
              className="w-20"
            >
              <ChevronLeftIcon className="w-4 h-4" />
              Back
            </Button>
            <Button
              type="button"
              disabled={isFormSubmitting}
              onClick={handleNextButton}
              className="w-20"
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
  );
}
