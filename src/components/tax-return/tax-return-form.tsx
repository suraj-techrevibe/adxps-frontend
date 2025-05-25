"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  taxReturnFormSchema,
  TaxReturnFormValues,
} from "@/schemas/tax-return-schema";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { TaxReturnBankForm } from "@/components/tax-return/tax-return-bank-form";
import { TaxReturnAddressForm } from "@/components/tax-return/tax-return-address-form";
import { TaxReturnContactForm } from "@/components/tax-return/tax-return-contact-form";
import { TaxReturnPersonalForm } from "@/components/tax-return/tax-return-personal-form";
import { TaxReturnEmploymentForm } from "@/components/tax-return/tax-return-employment-form";
import { TaxReturnIdentificationForm } from "@/components/tax-return/tax-return-identification-form";
import { TaxReturnPaymentForm } from "@/components/tax-return/tax-return-payment-form";

export function TaxReturnForm() {
  const form = useForm<TaxReturnFormValues>({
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
      employment: {
        taxFileNumber: "",
        numberOfJobsOnTax: "",
        receivesIncomeOnABN: "",
        abnIncome: "",
      },
      bank: {
        accountHolderName: "",
        bsbNumber: "",
        accountNumber: "",
        bankName: "",
      },
      identificationDocs: {
        files: [],
        url: "",
      },
      paymentDocs: {
        files: [],
        url: "",
      },
    },
  });

  function handleSubmitForm(values: TaxReturnFormValues) {
    console.log(values);
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmitForm)}
        className="flex flex-col gap-6"
      >
        <TaxReturnPersonalForm />
        <TaxReturnAddressForm />
        <TaxReturnContactForm />
        <TaxReturnEmploymentForm />
        <TaxReturnIdentificationForm />
        <TaxReturnBankForm />
        <TaxReturnPaymentForm />

        <Button type="submit" className="self-end">
          Submit
        </Button>
      </form>
    </Form>
  );
}
