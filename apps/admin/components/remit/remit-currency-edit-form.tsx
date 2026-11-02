"use client";

import {
  CheckIcon,
  ChevronsUpDownIcon,
  CloudAlertIcon,
  Loader2Icon,
  PlusIcon,
  RefreshCwOffIcon,
  TrashIcon,
} from "lucide-react";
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
  useGetRemitCurrencyByIdQuery,
  useUpdateRemitCurrencyMutation,
} from "@/store/api/remit-api";
import { cn } from "@workspace/ui/lib/utils";
import { countries } from "@/constants/shared/countries";
import { currencies } from "@/constants/shared/currencies";
import { useDebounce } from "@workspace/ui/hooks/use-debounce";

export function RemitCurrencyEditForm() {
  const params = useParams<{ currencyId: string }>();
  const [searchText, setSearchText] = useState<string>("");
  const debouncedSearchText = useDebounce(searchText);

  const {
    data: remitCurrencyInfo,
    isLoading,
    isError,
  } = useGetRemitCurrencyByIdQuery(params.currencyId);

  const queryParams = React.useMemo(() => {
    const qParams = new URLSearchParams({
      limit: "5",
      page: "1",
    });

    if (debouncedSearchText.length > 0) {
      qParams.append("code", debouncedSearchText);
    }

    if (remitCurrencyInfo?.code) {
      qParams.append("excludeCode", remitCurrencyInfo.code);
    }

    return qParams.toString();
  }, [debouncedSearchText, remitCurrencyInfo?.code]);

  const { data: remitCurrencies } = useGetRemitCurrenciesQuery(queryParams);

  const [updateRemitCurrency, { isLoading: isFormUpdating }] =
    useUpdateRemitCurrencyMutation();

  const form = useForm<RemitCurrencyFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(remitCurrencyFormSchema),
    defaultValues: {
      code: "",
      country: "",
      isDefault: false,
      isConversionAllowed: false,
      conversions: [],
    },
  });

  const {
    fields: conversionFields,
    append: appendConversion,
    remove: removeConversion,
  } = useFieldArray({
    name: "conversions",
    control: form.control,
  });

  async function handleFormSubmit(formValues: RemitCurrencyFormValues) {
    try {
      const payload = {
        ...formValues,
        conversions: formValues.isConversionAllowed
          ? formValues.conversions.map((conv) => ({
              ...conv,
              rate: parseFloat(conv.rate),
              fee: parseFloat(conv.fee),
              defaultAmount: parseFloat(conv.defaultAmount),
            }))
          : [],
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
      form.reset({
        code: remitCurrencyInfo.code,
        country: remitCurrencyInfo.country,
        isDefault: remitCurrencyInfo.isDefault,
        isConversionAllowed: remitCurrencyInfo.isConversionAllowed,
        conversions: remitCurrencyInfo.conversions.map((conv) => ({
          ...conv,
          rate: conv.rate.toString(),
          fee: conv.fee.toString(),
          defaultAmount: conv.defaultAmount.toString(),
        })),
      });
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
            <FormItem className="flex flex-col">
              <FormLabel>Currency</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant="outline"
                      role="combobox"
                      className={cn(
                        "w-full justify-between hover:bg-transparent hover:text-foreground",
                        !field.value &&
                          "text-muted-foreground hover:text-muted-foreground"
                      )}
                    >
                      {field.value ? (
                        <p className="truncate">{field.value}</p>
                      ) : (
                        "Select currency"
                      )}
                      <ChevronsUpDownIcon className="opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent align="start" className="p-0">
                  <Command>
                    <CommandInput
                      placeholder="Search currency..."
                      className="h-9"
                    />
                    <CommandList>
                      <CommandEmpty>No currency found.</CommandEmpty>
                      <CommandGroup>
                        {currencies.map((option) => {
                          const isSelected = field.value === option.code;

                          return (
                            <CommandItem
                              key={option.code}
                              value={option.code}
                              keywords={[option.name]}
                              onSelect={field.onChange}
                            >
                              <span className="text-muted-foreground w-8">
                                {option.code}
                              </span>
                              {option.name}
                              <CheckIcon
                                className={cn(
                                  "ml-auto",
                                  isSelected ? "opacity-100" : "opacity-0"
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
          name="country"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Country</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant="outline"
                      role="combobox"
                      className={cn(
                        "w-full justify-between hover:bg-transparent hover:text-foreground",
                        !field.value &&
                          "text-muted-foreground hover:text-muted-foreground"
                      )}
                    >
                      {field.value ? (
                        <p className="truncate">{field.value}</p>
                      ) : (
                        "Select country"
                      )}
                      <ChevronsUpDownIcon className="opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent align="start" className="p-0">
                  <Command>
                    <CommandInput
                      placeholder="Search country..."
                      className="h-9"
                    />
                    <CommandList>
                      <CommandEmpty>No country found.</CommandEmpty>
                      <CommandGroup>
                        {countries.map((option) => {
                          const isSelected = field.value === option.code;

                          return (
                            <CommandItem
                              key={option.code}
                              value={option.code}
                              keywords={[option.name]}
                              onSelect={field.onChange}
                            >
                              <span className="text-muted-foreground w-8">
                                {option.code}
                              </span>
                              {option.name}
                              <CheckIcon
                                className={cn(
                                  "ml-auto",
                                  isSelected ? "opacity-100" : "opacity-0"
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
          name="isDefault"
          render={({ field }) => (
            <FormItem className="col-span-1 sm:col-span-2">
              <div
                className={cn(
                  "flex flex-row items-center justify-between rounded-lg border p-3 shadow-xs",
                  !!form.formState.errors.isDefault && "border-destructive"
                )}
              >
                <div className="space-y-0.5">
                  <FormLabel>Default currency</FormLabel>
                  <FormDescription>
                    Mark this if you want this currency to appear by default.
                  </FormDescription>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="isConversionAllowed"
          render={({ field }) => (
            <FormItem className="col-span-1 sm:col-span-2">
              <div
                className={cn(
                  "flex flex-row items-center justify-between rounded-lg border p-3 shadow-xs",
                  !!form.formState.errors.isConversionAllowed &&
                    "border-destructive"
                )}
              >
                <div className="space-y-0.5">
                  <FormLabel>Conversion Allowed</FormLabel>
                  <FormDescription>
                    Enable if this currency can be converted to other
                    currencies.
                  </FormDescription>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        {form.watch("isConversionAllowed") && (
          <div className="flex flex-col gap-2 col-span-1 sm:col-span-2">
            <Card
              className={cn(
                "py-4 gap-2 shadow-xs",
                !!form.formState.errors.conversions && "border-destructive"
              )}
            >
              <CardHeader className="px-4">
                <CardTitle>Conversions</CardTitle>
                <CardAction>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      appendConversion({
                        target: "",
                        rate: "",
                        fee: "",
                        defaultAmount: "",
                        isDefault: false,
                      })
                    }
                  >
                    <PlusIcon />
                    Add
                  </Button>
                </CardAction>
              </CardHeader>

              <CardContent className="px-4 grid grid-cols-1 gap-2">
                {conversionFields.length === 0 ? (
                  <div>
                    <div className="flex flex-col gap-2 items-center justify-center py-12">
                      <RefreshCwOffIcon className="size-9" />

                      <div className="text-center">
                        <h3 className="font-bold text-lg">
                          No Conversion Added Yet
                        </h3>
                        <p className="text-sm text-muted-foreground max-w-md">
                          Click &quot;Add&quot; to include a new conversion for
                          this currency.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {conversionFields.map((conversionField, index) => {
                      return (
                        <div
                          key={conversionField.id}
                          className="p-4 border rounded-lg space-y-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-medium">
                              Conversion {index + 1}
                            </p>
                            <Button
                              type="button"
                              size="icon"
                              variant="outline"
                              onClick={() => removeConversion(index)}
                            >
                              <TrashIcon />
                            </Button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                            <FormField
                              control={form.control}
                              name={`conversions.${index}.target`}
                              render={({ field }) => (
                                <FormItem className="flex flex-col flex-1">
                                  <FormLabel>Target Currency</FormLabel>
                                  <Popover>
                                    <PopoverTrigger asChild>
                                      <FormControl>
                                        <Button
                                          variant="outline"
                                          role="combobox"
                                          className={cn(
                                            "w-full justify-between hover:bg-background hover:text-foreground font-normal",
                                            !field.value.length &&
                                              "text-muted-foreground hover:text-muted-foreground"
                                          )}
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
                                          <CommandEmpty>
                                            No currency found.
                                          </CommandEmpty>
                                          <CommandGroup>
                                            {remitCurrencies?.results.map(
                                              (currency) => {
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
                                                        field.value ===
                                                          currency.code
                                                          ? "opacity-100"
                                                          : "opacity-0"
                                                      )}
                                                    />
                                                  </CommandItem>
                                                );
                                              }
                                            )}
                                          </CommandGroup>
                                        </CommandList>
                                      </Command>
                                    </PopoverContent>
                                  </Popover>
                                  <FormDescription>
                                    Pick the currency you want to convert to.
                                    Each target must be unique.
                                  </FormDescription>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={form.control}
                              name={`conversions.${index}.rate`}
                              render={({ field }) => (
                                <FormItem className="flex-1">
                                  <FormLabel>Rate</FormLabel>
                                  <FormControl>
                                    <Input
                                      type="number"
                                      placeholder="Enter rate"
                                      {...field}
                                    />
                                  </FormControl>
                                  <FormDescription>
                                    Set the conversion rate — how much of the
                                    target currency equals one unit here.
                                  </FormDescription>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={form.control}
                              name={`conversions.${index}.fee`}
                              render={({ field }) => (
                                <FormItem className="flex-1">
                                  <FormLabel>Fee</FormLabel>
                                  <FormControl>
                                    <Input
                                      type="number"
                                      placeholder="Enter fee"
                                      {...field}
                                    />
                                  </FormControl>
                                  <FormDescription>
                                    Set a fixed fee in source currency charged
                                    for this conversion (enter 0 if no fee
                                    applies).
                                  </FormDescription>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={form.control}
                              name={`conversions.${index}.defaultAmount`}
                              render={({ field }) => (
                                <FormItem className="flex-1">
                                  <FormLabel>Default amount</FormLabel>
                                  <FormControl>
                                    <Input
                                      type="number"
                                      placeholder="Enter default amount"
                                      {...field}
                                    />
                                  </FormControl>
                                  <FormDescription>
                                    Set a flat amount to be entered when
                                    converting from the source currency to this
                                    currency.
                                  </FormDescription>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={form.control}
                              name={`conversions.${index}.isDefault`}
                              render={({ field }) => (
                                <FormItem className="col-span-1 sm:col-span-2">
                                  <div
                                    className={cn(
                                      "flex flex-row items-center justify-between rounded-lg border p-3 shadow-xs",
                                      !!form.formState.errors.conversions &&
                                        !!form.formState.errors.conversions[
                                          index
                                        ]?.isDefault &&
                                        "border-destructive"
                                    )}
                                  >
                                    <div className="space-y-0.5">
                                      <FormLabel>Default target</FormLabel>
                                      <FormDescription>
                                        Mark this target as the default
                                        conversion option. Only one target can
                                        be set as default.
                                      </FormDescription>
                                    </div>
                                    <FormControl>
                                      <Switch
                                        checked={field.value}
                                        onCheckedChange={field.onChange}
                                      />
                                    </FormControl>
                                  </div>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>

            {!!form.formState.errors.conversions && (
              <p className="text-destructive text-sm">
                {form.formState.errors.conversions.message}
              </p>
            )}
          </div>
        )}

        <div className="col-span-1 sm:col-span-2 flex justify-end">
          <Button type="submit" className="min-w-24" disabled={isFormUpdating}>
            {isFormUpdating ? (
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
