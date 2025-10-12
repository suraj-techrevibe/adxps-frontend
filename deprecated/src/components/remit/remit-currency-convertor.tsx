"use client";

import React from "react";
import { useForm } from "react-hook-form";
import flags from "react-phone-number-input/flags";
import { Country } from "react-phone-number-input";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  remitCurrencyConvertorFormSchema,
  RemitCurrencyConvertorFormValues,
} from "@/schemas/remit-schema";
import { Input } from "@/components/ui/input";
import { RemitCurrency } from "@/types/remit";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useGetRemitCurrenciesQuery } from "@/store/api/remitApi";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { roundOffFractionalNumber } from "@/helpers/round-off-fractional-number";

export function RemitCurrencyConvertor() {
  const [destinationCurrencies, setDestinationCurrencies] = React.useState<
    RemitCurrency[]
  >([]);

  const { data: remitCurrencyResult } = useGetRemitCurrenciesQuery(
    "limit=1000&page=1&sortBy=createdBy:asc"
  );

  const form = useForm<RemitCurrencyConvertorFormValues>({
    mode: "onSubmit",
    defaultValues: {
      from: "",
      to: "",
      amount: "",
    },
    resolver: zodResolver(remitCurrencyConvertorFormSchema),
  });

  const from = form.watch("from");
  const to = form.watch("to");
  const amount = form.watch("amount");

  async function handleChangeSourceCurrency(value: string) {
    const remitCurrencies = remitCurrencyResult?.results ?? [];
    const selectedCurrency = remitCurrencies.find((c) => c.code === value);

    if (!selectedCurrency) return;

    let newDestinations: RemitCurrency[] = [];

    if (selectedCurrency.isConversionRestricted) {
      newDestinations = remitCurrencies.filter((c) =>
        selectedCurrency.allowedTargetCurrencies.includes(c.code)
      );
    } else {
      newDestinations = remitCurrencies.filter(
        (c) => c.code !== selectedCurrency.code
      );
    }

    setDestinationCurrencies(newDestinations);
    form.setValue("to", newDestinations[0]?.code ?? "");
  }

  function handleFormSubmit(values: RemitCurrencyConvertorFormValues) {
    const targets = {
      ios: "https://apps.apple.com/np/app/ad-remit/id6745160031",
      android:
        "https://play.google.com/store/apps/details?id=com.xpress.ad&pcampaignid=web_share&pli=1",
      desktop: "https://adremit.com.au",
      whatsapp: "https://wa.me/61451618045",
    };

    if (values.from === "AUD" && ["NPR", "INR"].includes(values.to)) {
      const userAgent = navigator.userAgent;
      const isIOS = /iPad|iPhone|iPod/.test(userAgent);
      const isAndroid = /Android/i.test(userAgent);

      if (isIOS)
        return window.open(targets.ios, "_blank", "noopener,noreferrer");
      if (isAndroid)
        return window.open(targets.android, "_blank", "noopener,noreferrer");

      return window.open(targets.desktop, "_blank", "noopener,noreferrer");
    } else {
      const message = `Hi Ad Remit, I want to send ${values.from} ${values.amount} to ${values.to} ${convertedAmount}, can you please assist me?`;
      return window.open(
        `${targets.whatsapp}?text=${encodeURI(message)}`,
        "_blank",
        "noopener,noreferrer"
      );
    }
  }

  const sourceRemitCurrencies = React.useMemo(() => {
    const remitCurrencies = remitCurrencyResult?.results ?? [];
    return remitCurrencies.filter((currency) =>
      currency.isConversionRestricted
        ? currency.allowedTargetCurrencies.length > 0
        : true
    );
  }, [remitCurrencyResult?.results]);

  const {
    sourceCurrency,
    destinationCurrency,
    serviceCharge,
    netAmount,
    convertedAmount,
  } = React.useMemo(() => {
    const remitCurrencies = remitCurrencyResult?.results ?? [];
    const sourceCurrency = remitCurrencies.find((c) => c.code === from);
    const destinationCurrency = remitCurrencies.find((c) => c.code === to);

    const amountNum = Number(amount);
    if (!sourceCurrency || !destinationCurrency || isNaN(amountNum)) {
      return {
        sourceCurrency,
        destinationCurrency,
        serviceCharge: null,
        netAmount: null,
        convertedAmount: null,
      };
    }

    const serviceCharge =
      sourceCurrency.conversionFees?.[destinationCurrency.code] ??
      sourceCurrency.conversionFees?.default ??
      0;
    const netAmount = amountNum - serviceCharge;
    const baseAmount = netAmount / sourceCurrency.rate;
    const convertedAmount = baseAmount * destinationCurrency.rate;

    return {
      sourceCurrency,
      destinationCurrency,
      serviceCharge,
      netAmount,
      convertedAmount,
    };
  }, [from, to, amount, remitCurrencyResult?.results]);

  React.useEffect(() => {
    const remitCurrencies = remitCurrencyResult?.results ?? [];
    if (remitCurrencies.length === 0) return;

    const baseCurrency = remitCurrencies.find((c) => c.isBaseCurrency);
    if (!baseCurrency) return;

    form.setValue("from", baseCurrency.code);
    form.setValue("amount", "1005");

    const possibleDestinations = baseCurrency.isConversionRestricted
      ? remitCurrencies.filter((c) =>
          baseCurrency.allowedTargetCurrencies.includes(c.code)
        )
      : remitCurrencies.filter((c) => c.code !== baseCurrency.code);

    setDestinationCurrencies(possibleDestinations);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remitCurrencyResult?.results]);

  React.useEffect(() => {
    if (destinationCurrencies[0]) {
      form.setValue("to", destinationCurrencies[0].code);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [destinationCurrencies]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)}>
        <Card className="py-4">
          <CardContent className="px-4">
            <div className="flex">
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormControl>
                      <Input
                        className="w-full rounded-e-none rounded-s-md"
                        placeholder="Enter amount"
                        {...field}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="from"
                render={({ field }) => (
                  <FormItem className="min-w-28">
                    <Select
                      value={field.value}
                      onValueChange={(value) => {
                        field.onChange(value);
                        handleChangeSourceCurrency(value);
                      }}
                    >
                      <FormControl>
                        <SelectTrigger className="w-full rounded-s-none rounded-e-md">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {sourceRemitCurrencies?.map((option) => {
                          const Flag = flags[option.countryCode as Country];

                          return (
                            <SelectItem key={option.id} value={option.code}>
                              <span className="flex h-4 w-6 overflow-hidden rounded-xs bg-foreground/10 [&_svg:not([class*='size-'])]:size-full">
                                {Flag && <Flag title={option.code} />}
                              </span>
                              {option.code}
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
            </div>

            <div className="relative space-y-3 py-3">
              <Separator
                orientation="vertical"
                className="absolute top-0 left-4"
              />

              <InfoRow
                label="(Service charge)"
                value={`${from} ${serviceCharge ?? "0"}`}
              />
              <InfoRow
                label="(Amount we'll convert)"
                value={`${from} ${
                  netAmount && !isNaN(netAmount) ? netAmount : "0"
                }`}
              />
              <InfoRow
                label="(Conversion rate)"
                value={
                  sourceCurrency && destinationCurrency
                    ? roundOffFractionalNumber(
                        destinationCurrency.rate / sourceCurrency.rate,
                        5
                      )
                    : "0"
                }
              />
            </div>

            <div className="flex">
              <Input
                placeholder="Enter amount"
                className="w-full rounded-e-none rounded-s-md pointer-events-none"
                value={
                  convertedAmount !== null
                    ? roundOffFractionalNumber(convertedAmount, 5)
                    : ""
                }
                onChange={() => {}}
              />

              <FormField
                control={form.control}
                name="to"
                render={({ field }) => (
                  <FormItem className="min-w-28">
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="w-full rounded-s-none rounded-e-md">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {destinationCurrencies.map((option) => {
                          const Flag = flags[option.countryCode as Country];

                          return (
                            <SelectItem key={option.id} value={option.code}>
                              <span className="flex h-4 w-6 overflow-hidden rounded-xs bg-foreground/10 [&_svg:not([class*='size-'])]:size-full">
                                {Flag && <Flag title={option.code} />}
                              </span>
                              {option.code}
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
            </div>
          </CardContent>

          <CardFooter className="px-4">
            <Button variant="default" className="w-full">
              Send Money
            </Button>
          </CardFooter>
        </Card>
      </form>
    </Form>
  );
}

function InfoRow({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex items-center relative pl-8 text-sm gap-1">
      <div className="absolute top-1.25 left-2.75 bg-primary size-2.5 rounded-full" />
      <p className="font-semibold min-w-20">{value}</p>
      <p className="text-muted-foreground truncate">{label}</p>
    </div>
  );
}
