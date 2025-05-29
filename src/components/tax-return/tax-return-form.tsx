"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  taxReturnFormSchema,
  TaxReturnFormValues,
} from "@/schemas/tax-return-schema";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { TaxReturnFirstForm } from "@/components/tax-return/tax-return-first-form";
import { TaxReturnThirdForm } from "@/components/tax-return/tax-return-third-form";
import { TaxReturnSecondForm } from "@/components/tax-return/tax-return-second-form";

export function TaxReturnForm() {
  const [activeTab, setActiveTab] = useState<string>("first");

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
        url: "",
      },
      paymentDoc: {
        files: [],
        url: "",
      },
      notes: "",
      hasAgreed: false,
    },
  });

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
          const formValues = form.getValues();
          console.log(formValues);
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
              disabled={activeTab === "first"}
              onClick={handleBackButton}
            >
              Back
            </Button>
            <Button type="button" onClick={handleNextButton}>
              {activeTab === "third" ? "Submit" : "Next"}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </Form>
  );
}
