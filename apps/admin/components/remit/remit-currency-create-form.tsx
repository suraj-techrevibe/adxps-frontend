"use client";

import {
  CheckIcon,
  ChevronsUpDownIcon,
  Loader2Icon,
  PlusIcon,
  TrashIcon,
  XIcon,
} from "lucide-react";
import React, { useState } from "react";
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
} from "@workspace/ui/components/form";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@workspace/ui/components/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/popover";
import { Badge } from "@workspace/ui/components/badge";
import { Input } from "@workspace/ui/components/input";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { Switch } from "@workspace/ui/components/switch";

import {
  remitCurrencyFormSchema,
  RemitCurrencyFormValues,
} from "@/schemas/remit";
import {
  useGetRemitCurrenciesQuery,
  useCreateRemitCurrencyMutation,
} from "@/store/api/remit-api";
import { cn } from "@workspace/ui/lib/utils";
import { useDebounce } from "@workspace/ui/hooks/use-debounce";

export function RemitCurrencyCreateForm() {
  const [searchText, setSearchText] = useState<string>("");
  const debouncedSearchText = useDebounce(searchText);

  const { data: remitCurrencies } = useGetRemitCurrenciesQuery(
    `limit=5&page=1&code=${debouncedSearchText}`
  );

  const [createRemitCurrency, { isLoading: isFormSubmitting }] =
    useCreateRemitCurrencyMutation();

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

      await createRemitCurrency(payload).unwrap();
      form.reset();
      toast.success("Create currency successfully");
    } catch {
      toast.error("Failed to create currency");
    }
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

        <Card className="col-span-1 sm:col-span-2 py-4 gap-2 shadow-xs">
          <CardHeader className="px-4">
            <CardTitle>Currency Settings</CardTitle>
          </CardHeader>
          <CardContent className="px-4 grid grid-cols-1 gap-4">
            <FormField
              control={form.control}
              name="isBaseCurrency"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-xs">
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
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-xs">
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
                              {remitCurrencies?.results.map((currency) => {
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

        <Card className="col-span-1 sm:col-span-2 py-4 gap-3 shadow-xs">
          <CardHeader className="px-4">
            <CardTitle>Conversion Fees</CardTitle>
            <CardAction>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  appendConversionFee({ targetCurrency: "", fee: "" })
                }
              >
                <PlusIcon />
                Add currency
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent className="px-4 grid grid-cols-1 gap-2">
            {conversionFeeFields.map((field, index) => {
              return (
                <div key={field.id} className="flex gap-2">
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

                                      return true;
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
          </CardContent>
        </Card>

        <div className="col-span-1 sm:col-span-2 flex justify-end">
          <Button
            type="submit"
            className="min-w-24"
            disabled={isFormSubmitting}
          >
            {isFormSubmitting ? (
              <Loader2Icon className="size-5 animate-spin" />
            ) : (
              "Submit"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
