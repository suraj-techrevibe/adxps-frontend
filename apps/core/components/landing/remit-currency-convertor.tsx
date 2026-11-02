"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "@workspace/ui/lib/utils";
import { RepeatIcon } from "lucide-react";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
} from "@workspace/ui/components/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import { Input } from "@workspace/ui/components/input";
import { Button } from "@workspace/ui/components/button";
import { Separator } from "@workspace/ui/components/separator";
import { type Country, flags } from "@workspace/ui/components/phone-input";
import { Card, CardContent, CardFooter } from "@workspace/ui/components/card";

import {
  remitCurrencyConvertorFormSchema,
  RemitCurrencyConvertorFormValues,
} from "@/schemas/remit-schema";
import { RemitCurrency } from "@workspace/types/remit";
import { useGetRemitCurrenciesQuery } from "@/store/api/remit-api";
import { countryCurrencyMap } from "@/constants/country-currency-map";
import { roundOffFractionalNumber } from "@workspace/utils/round-off-fractional-number";

export function RemitCurrencyConvertor({
  accent,
  borderClassName,
}: {
  accent?: string;
  borderClassName?: string;
} = {}) {
  const [selectedCurrency, setSelectedCurrency] =
    React.useState<RemitCurrency | null>(null);

  const { data: remitCurrencyResult } = useGetRemitCurrenciesQuery(
    "limit=1000&page=1&sortBy=createdBy:asc"
  );

  const form = useForm<RemitCurrencyConvertorFormValues>({
    mode: "onSubmit",
    defaultValues: {
      sourceCurrency: "",
      destinationCurrency: "",
      amount: "",
    },
    resolver: zodResolver(remitCurrencyConvertorFormSchema),
  });

  const sourceCurrencyCode = form.watch("sourceCurrency");
  const destinationCurrencyCode = form.watch("destinationCurrency");
  const amount = form.watch("amount");

  function handleFormSubmit(values: RemitCurrencyConvertorFormValues) {
    const targets = {
      ios: "https://apps.apple.com/np/app/ad-remit/id6745160031",
      android:
        "https://play.google.com/store/apps/details?id=com.xpress.ad&pcampaignid=web_share&pli=1",
      desktop: "https://adremit.com.au",
      whatsapp: "https://wa.me/61451618045",
    };

    if (
      values.sourceCurrency === "AUD" &&
      ["NPR", "INR"].includes(values.destinationCurrency)
    ) {
      const userAgent = navigator.userAgent;
      const isIOS = /iPad|iPhone|iPod/.test(userAgent);
      const isAndroid = /Android/i.test(userAgent);

      if (isIOS)
        return window.open(targets.ios, "_blank", "noopener,noreferrer");

      if (isAndroid)
        return window.open(targets.android, "_blank", "noopener,noreferrer");

      return window.open(targets.desktop, "_blank", "noopener,noreferrer");
    } else {
      const message = `Hi Ad Remit, I want to send ${values.sourceCurrency} ${values.destinationCurrency} to ${values.destinationCurrency} ${convertedAmount}, can you please assist me?`;

      return window.open(
        `${targets.whatsapp}?text=${encodeURI(message)}`,
        "_blank",
        "noopener,noreferrer"
      );
    }
  }

  const { serviceCharge, rate, netAmount, convertedAmount } =
    React.useMemo(() => {
      const sourceCurrency = remitCurrencyResult?.results.find(
        (c) => c.code === sourceCurrencyCode
      );
      const amountNumber = Number(amount);

      if (!sourceCurrency || isNaN(amountNumber)) {
        return {
          sourceCurrency,
          serviceCharge: 0,
          rate: 1,
          netAmount: 0,
          convertedAmount: 0,
        };
      }

      const conversionItem = sourceCurrency.conversions.find(
        (c) => c.target === destinationCurrencyCode
      );

      const serviceCharge = conversionItem?.fee ?? 0;
      const rate = conversionItem?.rate ?? 1;
      const netAmount = amountNumber - serviceCharge;
      const convertedAmount = netAmount * rate;

      return {
        serviceCharge,
        rate,
        netAmount,
        convertedAmount,
      };
    }, [
      sourceCurrencyCode,
      destinationCurrencyCode,
      amount,
      remitCurrencyResult?.results,
    ]);

  React.useEffect(() => {
    const remitCurrencies = remitCurrencyResult?.results ?? [];
    if (remitCurrencies.length === 0) return;

    const defaultSourceCurrency = remitCurrencies.find((c) => c.isDefault);
    if (!defaultSourceCurrency) return;

    setSelectedCurrency(defaultSourceCurrency);
  }, [remitCurrencyResult?.results]);

  React.useEffect(() => {
    if (selectedCurrency) {
      form.setValue("sourceCurrency", selectedCurrency.code);

      const defaultConversion = selectedCurrency.conversions.find(
        (c) => c.isDefault
      );

      if (!defaultConversion) {
        form.setValue(
          "destinationCurrency",
          selectedCurrency.conversions[0]?.target ?? ""
        );
        form.setValue(
          "amount",
          selectedCurrency.conversions[0]?.defaultAmount.toString() ?? ""
        );
      } else {
        form.setValue("destinationCurrency", defaultConversion.target);
        form.setValue("amount", defaultConversion.defaultAmount.toString());
      }
    }
  }, [selectedCurrency, form]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)}>
        <div className={cn("rounded-2xl border bg-white/70 p-4 text-slate-900", borderClassName)}>
          <div className="mb-4 flex items-center gap-2">
            <div
              className="grid size-10 place-items-center rounded-xl text-white"
              style={{ backgroundColor: accent }}
            >
              <RepeatIcon className="size-5" />
            </div>
            <div>
              <p className="font-display text-lg font-bold text-[#19145d]">
                Currency Convertor
              </p>
              <p className="text-xs text-muted-foreground">
                Check current rates and send money.
              </p>
            </div>
          </div>
          <div className="space-y-4">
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
                name="sourceCurrency"
                render={({ field }) => (
                  <FormItem className="min-w-28">
                    <Select
                      value={field.value}
                      onValueChange={(value) => {
                        field.onChange(value);
                        setSelectedCurrency(
                          remitCurrencyResult?.results.find(
                            (c) => c.code === value
                          ) ?? null
                        );
                      }}
                    >
                      <FormControl>
                        <SelectTrigger className="w-full rounded-s-none rounded-e-md">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {remitCurrencyResult?.results
                          ?.filter((option) => option.isConversionAllowed)
                          .map((option) => {
                            const Flag = flags[option.country as Country];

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
                value={`${sourceCurrencyCode} ${serviceCharge}`}
                accent={accent}
              />
              <InfoRow
                label="(Amount we'll convert)"
                value={`${destinationCurrencyCode} ${netAmount}`}
                accent={accent}
              />
              <InfoRow
                label="(Conversion rate)"
                value={
                  sourceCurrencyCode &&
                  destinationCurrencyCode &&
                  roundOffFractionalNumber(rate, 5)
                }
                accent={accent}
              />
            </div>

            <div className="flex">
              <Input
                placeholder="Enter amount"
                className="w-full rounded-e-none rounded-s-md pointer-events-none"
                value={roundOffFractionalNumber(convertedAmount, 5)}
                onChange={() => {}}
              />

              <FormField
                control={form.control}
                name="destinationCurrency"
                render={({ field }) => (
                  <FormItem className="min-w-28">
                    <Select
                      value={field.value}
                      onValueChange={(value) => {
                        field.onChange(value);
                        form.setValue(
                          "amount",
                          selectedCurrency?.conversions
                            .find((c) => c.target === value)
                            ?.defaultAmount.toString() ?? ""
                        );
                      }}
                    >
                      <FormControl>
                        <SelectTrigger className="w-full rounded-s-none rounded-e-md">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {selectedCurrency?.conversions.map((option) => {
                          const Flag =
                            flags[
                              (countryCurrencyMap.find(
                                (c) => c.currencyCode === option.target
                              )?.code as Country) ?? ""
                            ];

                          return (
                            <SelectItem
                              key={option.target}
                              value={option.target}
                            >
                              <span className="flex h-4 w-6 overflow-hidden rounded-xs bg-foreground/10 [&_svg:not([class*='size-'])]:size-full">
                                {Flag && <Flag title={option.target} />}
                              </span>
                              {option.target}
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
            </div>
          </div>

          <Button className="w-full mt-4" style={{ backgroundColor: accent }}>
            Send Money
          </Button>
        </div>
      </form>
    </Form>
  );
}

function InfoRow({ label, value, accent }: { label: string; value: string | number; accent?: string }) {
  return (
    <div className="flex items-center relative pl-8 text-sm gap-1">
      <div className="absolute top-1.25 left-2.75 size-2.5 rounded-full" style={{ backgroundColor: accent || "hsl(var(--primary))" }} />
      <p className="font-semibold min-w-20">{value}</p>
      <p className="text-muted-foreground truncate">{label}</p>
    </div>
  );
}
