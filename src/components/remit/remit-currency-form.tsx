"use client";

import {
  CheckIcon,
  ChevronsUpDownIcon,
  Loader2Icon,
  TrashIcon,
  XIcon,
} from "lucide-react";
import { toast } from "sonner";
import React, { useState } from "react";
import { useParams } from "next/navigation";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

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
  useCreateRemitCurrencyMutation,
  useGetRemitCurrenciesQuery,
  useLazyGetRemitCurrencyByIdQuery,
  useUpdateRemitCurrencyMutation,
} from "@/store/api/remitApi";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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

type RemitCurrencyFormProps = {
  isEditing?: boolean;
};

export function RemitCurrencyForm({
  isEditing = false,
}: RemitCurrencyFormProps) {
  const params = useParams<{ currencyId?: string }>();
  const [searchText, setSearchText] = useState<string>("");
  const debouncedSearchText = useDebounce(searchText);

  const { data: remitCurrencies } = useGetRemitCurrenciesQuery(
    `limit=5&page=1&code=${debouncedSearchText}`
  );
  const [getRemitCurrencyById] = useLazyGetRemitCurrencyByIdQuery();

  const [createRemitCurrency, { isLoading: isCurrencyCreating }] =
    useCreateRemitCurrencyMutation();
  const [updateRemitCurrency, { isLoading: isCurrencyUpdating }] =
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

      if (isEditing && params.currencyId) {
        await updateRemitCurrency({
          id: params.currencyId,
          body: payload,
        }).unwrap();
        toast.success("Update currency successfully");
      } else {
        await createRemitCurrency(payload).unwrap();
        form.reset();
        toast.success("Create currency successfully");
      }
    } catch {
      toast.error(
        isEditing ? "Failed to update currency" : "Failed to create currency"
      );
    }
  }

  async function handleGetRemitCurrencyById() {
    try {
      if (!params.currencyId) {
        throw new Error("Currency id is required");
      }

      const response = await getRemitCurrencyById(params.currencyId).unwrap();
      form.setValue("code", response.code);
      form.setValue("rate", response.rate.toString());
      form.setValue("countryCode", response.countryCode);
      form.setValue("isBaseCurrency", response.isBaseCurrency);
      form.setValue("isConversionRestricted", response.isConversionRestricted);
      form.setValue(
        "allowedTargetCurrencies",
        response.allowedTargetCurrencies
      );
      form.setValue(
        "conversionFees",
        Object.entries(response.conversionFees).map(([currency, fee]) => ({
          targetCurrency: currency,
          fee: fee.toString(),
        }))
      );
    } catch {
      toast.error("Failed to fetch currency");
    }
  }

  React.useEffect(() => {
    if (isEditing) {
      handleGetRemitCurrencyById();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
                                .filter((currency) => {
                                  if (isEditing && params.currencyId) {
                                    return currency.id !== params.currencyId;
                                  } else {
                                    return true;
                                  }
                                })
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
                                      const isEditingCurrency =
                                        isEditing && params.currencyId;

                                      if (
                                        isRestricted &&
                                        !allowedCurrencies.includes(
                                          currency.code
                                        )
                                      ) {
                                        return false;
                                      }

                                      if (isEditingCurrency) {
                                        return (
                                          currency.id !== params.currencyId
                                        );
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
          <Button
            type="submit"
            className="min-w-24"
            disabled={isCurrencyCreating || isCurrencyUpdating}
          >
            {isCurrencyCreating || isCurrencyUpdating ? (
              <Loader2Icon className="size-5 animate-spin" />
            ) : isEditing ? (
              "Update"
            ) : (
              "Submit"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
