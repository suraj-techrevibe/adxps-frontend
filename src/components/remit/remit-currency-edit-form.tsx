"use client";

import {
  CheckIcon,
  ChevronsUpDownIcon,
  CloudAlertIcon,
  Loader2Icon,
  TrashIcon,
  XIcon,
} from "lucide-react";
import { toast } from "sonner";
import React, { useState } from "react";
import { useParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  useGetRemitCurrenciesQuery,
  useGetRemitCurrencyByIdQuery,
  useUpdateRemitCurrencyMutation,
} from "@/store/api/remitApi";
import {
  remitCurrencyFormSchema,
  RemitCurrencyFormValues,
} from "@/schemas/remit-schema";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useDebounce } from "@/hooks/use-debounce";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function RemitCurrencyEditForm() {
  const params = useParams<{ currencyId: string }>();
  const [searchText, setSearchText] = useState<string>("");
  const debouncedSearchText = useDebounce(searchText);

  const { data: remitCurrencies } = useGetRemitCurrenciesQuery(
    `limit=5&page=1&code=${debouncedSearchText}`
  );
  const {
    data: remitCurrencyInfo,
    isLoading,
    isError,
  } = useGetRemitCurrencyByIdQuery(params.currencyId);

  const [updateRemitCurrency, { isLoading: isFormUpdating }] =
    useUpdateRemitCurrencyMutation();

  const form = useForm<RemitCurrencyFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(remitCurrencyFormSchema),
    defaultValues: {
      code: "",
      rate: "",
      countryCode: "",
      isBaseCurrency: false,
      isConversionRestricted: false,
      allowedTargetCurrencies: [],
      conversionFees: [{ targetCurrency: "default", fee: "0" }],
    },
  });

  const {
    fields: conversionFeeFields,
    append: appendConversionFee,
    remove: removeConversionFee,
  } = useFieldArray({
    name: "conversionFees",
    control: form.control,
  });

  async function handleFormSubmit(formValues: RemitCurrencyFormValues) {
    try {
      const payload = {
        ...formValues,
        rate: parseFloat(formValues.rate),
        conversionFees: formValues.conversionFees.reduce(
          (acc, { targetCurrency, fee }) => {
            acc[targetCurrency] = parseFloat(fee);
            return acc;
          },
          {} as Record<string, number>
        ),
      };

      await updateRemitCurrency({
        id: params.currencyId,
        body: payload,
      }).unwrap();
      toast.success("Update currency successfully");
    } catch {
      toast.error("Failed to update currency");
    }
  }

  React.useEffect(() => {
    if (remitCurrencyInfo) {
      form.setValue("code", remitCurrencyInfo.code);
      form.setValue("rate", remitCurrencyInfo.rate.toString());
      form.setValue("countryCode", remitCurrencyInfo.countryCode);
      form.setValue("isBaseCurrency", remitCurrencyInfo.isBaseCurrency);
      form.setValue(
        "isConversionRestricted",
        remitCurrencyInfo.isConversionRestricted
      );
      form.setValue(
        "allowedTargetCurrencies",
        remitCurrencyInfo.allowedTargetCurrencies
      );
      form.setValue(
        "conversionFees",
        Object.entries(remitCurrencyInfo.conversionFees).map(
          ([currency, fee]) => ({
            targetCurrency: currency,
            fee: fee.toString(),
          })
        )
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remitCurrencyInfo]);

  if (isLoading) {
    return (
      <div className="w-full py-12 flex justify-center items-center">
        <Loader2Icon className="size-5 animate-spin" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col gap-2 items-center justify-center py-12">
        <CloudAlertIcon className="size-10" />

        <div className="text-center">
          <h3 className="font-bold text-xl">Unable to load currency</h3>
          <p className="text-sm text-muted-foreground max-w-md">
            The specified currency could not be found. Please verify that the
            currency ID is correct and try again.
          </p>
        </div>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleFormSubmit)}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start"
      >
        <FormField
          control={form.control}
          name="code"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Code</FormLabel>
              <FormControl>
                <Input placeholder="Enter code" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="rate"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Rate</FormLabel>
              <FormControl>
                <Input type="number" placeholder="Enter rate" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="countryCode"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Country Code</FormLabel>
              <FormControl>
                <Input placeholder="Enter country code" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Card className="col-span-1 sm:col-span-2 py-4 gap-2">
          <CardHeader className="px-4">
            <CardTitle>Currency Settings</CardTitle>
          </CardHeader>
          <CardContent className="px-4 grid grid-cols-1 gap-4">
            <FormField
              control={form.control}
              name="isBaseCurrency"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                  <div className="space-y-0.5">
                    <FormLabel>Base currency</FormLabel>
                    <FormDescription>
                      Mark this currency as the base for all exchange rates.
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="isConversionRestricted"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                  <div className="space-y-0.5">
                    <FormLabel>Conversion Restricted</FormLabel>
                    <FormDescription>
                      Enable restrictions on currency conversion.
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            {form.watch("isConversionRestricted") && (
              <FormField
                control={form.control}
                name="allowedTargetCurrencies"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Allowed Currencies</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            role="combobox"
                            className={cn(
                              "w-full justify-between hover:bg-background hover:text-foreground",
                              !field.value.length &&
                                "text-muted-foreground hover:text-muted-foreground"
                            )}
                          >
                            {field.value.length ? (
                              <div className="flex gap-1">
                                {field.value.map((currency) => {
                                  return (
                                    <Badge
                                      key={currency}
                                      variant="outline"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        field.onChange(
                                          field.value.filter(
                                            (c) => c !== currency
                                          )
                                        );
                                      }}
                                    >
                                      {currency}
                                      <XIcon className="size-3" />
                                    </Badge>
                                  );
                                })}
                              </div>
                            ) : (
                              "Select currencies"
                            )}

                            <ChevronsUpDownIcon className="opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent align="start" className="w-[300px] p-0">
                        <Command>
                          <CommandInput
                            placeholder="Search currency..."
                            className="h-9"
                            value={searchText}
                            onValueChange={setSearchText}
                          />
                          <CommandList>
                            <CommandEmpty>No currency found.</CommandEmpty>
                            <CommandGroup>
                              {remitCurrencies?.results
                                .filter(
                                  (currency) =>
                                    currency.id !== params.currencyId
                                )
                                .map((currency) => {
                                  const isSelected = field.value.some(
                                    (c) => c === currency.code
                                  );

                                  return (
                                    <CommandItem
                                      key={currency.code}
                                      value={currency.code}
                                      onSelect={() => {
                                        field.onChange(
                                          isSelected
                                            ? field.value.filter(
                                                (c) => c !== currency.code
                                              )
                                            : [...field.value, currency.code]
                                        );
                                      }}
                                    >
                                      {currency.code}
                                      <CheckIcon
                                        className={cn(
                                          "ml-auto",
                                          field.value.includes(currency.code)
                                            ? "opacity-100"
                                            : "opacity-0"
                                        )}
                                      />
                                    </CommandItem>
                                  );
                                })}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
          </CardContent>
        </Card>

        <Card className="col-span-1 sm:col-span-2 py-4 gap-2">
          <CardHeader className="px-4">
            <CardTitle>Conversion Fees</CardTitle>
          </CardHeader>
          <CardContent className="px-4 grid grid-cols-1 gap-2">
            {conversionFeeFields.map((field, index) => {
              return (
                <div key={field.id} className="flex gap-2">
                  {/* <FormField
                    control={form.control}
                    name={`conversionFees.${index}.targetCurrency`}
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <Select
                          defaultValue={field.value}
                          onValueChange={field.onChange}
                          disabled={index === 0}
                        >
                          <FormControl>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Select currency" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="default">Default</SelectItem>
                            {remitCurrencies?.results
                              .filter((currency) => {
                                if (isEditing && params.currencyId) {
                                  return currency.id !== params.currencyId;
                                } else {
                                  return true;
                                }
                              })
                              .map((currency) => {
                                return (
                                  <SelectItem
                                    key={currency.code}
                                    value={currency.code}
                                  >
                                    {currency.code}
                                  </SelectItem>
                                );
                              })}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  /> */}

                  <FormField
                    control={form.control}
                    name={`conversionFees.${index}.targetCurrency`}
                    render={({ field }) => (
                      <FormItem className="flex flex-col flex-1">
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant="outline"
                                role="combobox"
                                className={cn(
                                  "w-full justify-between hover:bg-background hover:text-foreground",
                                  !field.value.length &&
                                    "text-muted-foreground hover:text-muted-foreground"
                                )}
                                disabled={index === 0}
                              >
                                {field.value.length
                                  ? field.value
                                  : "Select currency"}

                                <ChevronsUpDownIcon className="opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent
                            align="start"
                            className="w-[300px] p-0"
                          >
                            <Command>
                              <CommandInput
                                placeholder="Search currency..."
                                className="h-9"
                                value={searchText}
                                onValueChange={setSearchText}
                              />
                              <CommandList>
                                <CommandEmpty>No currency found.</CommandEmpty>
                                <CommandGroup>
                                  {remitCurrencies?.results
                                    .filter((currency) => {
                                      const isRestricted = form.watch(
                                        "isConversionRestricted"
                                      );
                                      const allowedCurrencies = form.watch(
                                        "allowedTargetCurrencies"
                                      );

                                      if (
                                        isRestricted &&
                                        !allowedCurrencies.includes(
                                          currency.code
                                        )
                                      ) {
                                        return false;
                                      }

                                      return currency.id !== params.currencyId;
                                    })
                                    .map((currency) => {
                                      return (
                                        <CommandItem
                                          key={currency.code}
                                          value={currency.code}
                                          onSelect={field.onChange}
                                        >
                                          {currency.code}
                                          <CheckIcon
                                            className={cn(
                                              "ml-auto",
                                              field.value === currency.code
                                                ? "opacity-100"
                                                : "opacity-0"
                                            )}
                                          />
                                        </CommandItem>
                                      );
                                    })}
                                </CommandGroup>
                              </CommandList>
                            </Command>
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`conversionFees.${index}.fee`}
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="Enter fee"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="button"
                    size="icon"
                    variant="outline"
                    disabled={index === 0}
                    onClick={() => removeConversionFee(index)}
                  >
                    <TrashIcon />
                  </Button>
                </div>
              );
            })}

            <Button
              className="w-min"
              type="button"
              variant="outline"
              onClick={() =>
                appendConversionFee({ targetCurrency: "", fee: "" })
              }
            >
              Add currency
            </Button>
          </CardContent>
        </Card>

        <div className="col-span-1 sm:col-span-2 flex justify-end">
          <Button type="submit" className="min-w-24" disabled={isFormUpdating}>
            {isFormUpdating ? (
              <Loader2Icon className="size-5 animate-spin" />
            ) : (
              "Update"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
