"use client";

import React from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useFormContext } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@workspace/ui/components/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/popover";
import { Input } from "@workspace/ui/components/input";
import { Button } from "@workspace/ui/components/button";
import { Calendar } from "@workspace/ui/components/calendar";

import { cn } from "@workspace/ui/lib/utils";
import { VisaStatusEnum } from "@workspace/types/shared";
import { TaxFilingFormValues } from "@/schemas/tax-filing-form";
import { visaStatusOptions } from "@/constants/visa-status-options";
import { FieldBox } from "@/components/tax-filing/field-box";

export function TaxFilingSecondForm() {
  const form = useFormContext<TaxFilingFormValues>();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="leading-none font-semibold">Visa Information</p>
          <p className="text-muted-foreground text-sm">
            Please provide your current visa status and Medicare eligibility.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
          <FormField
            control={form.control}
            name="visaStatus"
            render={({ field }) => (
              <FormItem>
                <FieldBox label="Visa status">
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="w-full border-0 shadow-none p-0 h-auto focus:ring-0 focus-visible:ring-0">
                        <SelectValue placeholder="Select visa status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {visaStatusOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FieldBox>
                <FormMessage />
              </FormItem>
            )}
          />

          {[VisaStatusEnum.Citizenship, VisaStatusEnum.PermanentResidentVisa].includes(
            form.watch("visaStatus") as VisaStatusEnum
          ) && (
            <FormField
              control={form.control}
              name="hasMedicare"
              render={({ field }) => (
                <FormItem>
                  <FieldBox label="Do you have Medicare?">
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="w-full border-0 shadow-none p-0 h-auto focus:ring-0 focus-visible:ring-0">
                          <SelectValue placeholder="Select an option" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="yes">Yes</SelectItem>
                        <SelectItem value="no">No</SelectItem>
                      </SelectContent>
                    </Select>
                  </FieldBox>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="leading-none font-semibold">Work Information</p>
          <p className="text-muted-foreground text-sm">
            Please provide your job title, Tax File Number, and number of jobs held this year.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
          <FormField
            control={form.control}
            name="workPosition"
            render={({ field }) => (
              <FormItem>
                <FieldBox label="Work position">
                  <FormControl>
                    <Input placeholder="Enter work position" {...field} className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent" />
                  </FormControl>
                </FieldBox>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="taxFileNumber"
            render={({ field }) => (
              <FormItem>
                <FieldBox label="Tax file number">
                  <FormControl>
                    <Input type="number" placeholder="Enter tax file number" {...field} className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent" />
                  </FormControl>
                </FieldBox>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="numberOfJobsOnTax"
            render={({ field }) => (
              <FormItem>
                <FieldBox label="Number of jobs on tax">
                  <FormControl>
                    <Input type="number" placeholder="Enter number of jobs" {...field} className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent" />
                  </FormControl>
                </FieldBox>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="leading-none font-semibold">ABN Information</p>
          <p className="text-muted-foreground text-sm">
            Please provide your ABN, income earned through it, and any associated claimable expenses.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
          <FormField
            control={form.control}
            name="abn.hasIncomeOnABN"
            render={({ field }) => (
              <FormItem>
                <FieldBox label="Do you have income on ABN?">
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="w-full border-0 shadow-none p-0 h-auto focus:ring-0 focus-visible:ring-0">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="yes">Yes</SelectItem>
                      <SelectItem value="no">No</SelectItem>
                    </SelectContent>
                  </Select>
                </FieldBox>
                <FormMessage />
              </FormItem>
            )}
          />

          {form.watch("abn.hasIncomeOnABN") === "yes" && (
            <>
              <FormField
                control={form.control}
                name="abn.abnNumber"
                render={({ field }) => (
                  <FormItem>
                    <FieldBox label="ABN">
                      <FormControl>
                        <Input type="number" placeholder="Enter your abn" {...field} className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent" />
                      </FormControl>
                    </FieldBox>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="abn.incomeOnABN"
                render={({ field }) => (
                  <FormItem>
                    <FieldBox label="Income on ABN">
                      <FormControl>
                        <Input type="number" placeholder="Enter amount" {...field} className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent" />
                      </FormControl>
                    </FieldBox>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="abn.totalClaimableExpenses"
                render={({ field }) => (
                  <FormItem>
                    <FieldBox label="Total claimable expenses">
                      <FormControl>
                        <Input type="number" placeholder="Enter amount" {...field} className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent" />
                      </FormControl>
                    </FieldBox>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="leading-none font-semibold">Share Market Information</p>
          <p className="text-muted-foreground text-sm">
            Please specify if you engaged in share market trading during the year and provide details of any income earned.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
          <FormField
            control={form.control}
            name="shareMarket.hasShareMarketTrade"
            render={({ field }) => (
              <FormItem>
                <FieldBox label="Do you have trade in the share market?">
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="w-full border-0 shadow-none p-0 h-auto focus:ring-0 focus-visible:ring-0">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="yes">Yes</SelectItem>
                      <SelectItem value="no">No</SelectItem>
                    </SelectContent>
                  </Select>
                </FieldBox>
                <FormMessage />
              </FormItem>
            )}
          />

          {form.watch("shareMarket.hasShareMarketTrade") === "yes" && (
            <FormField
              control={form.control}
              name="shareMarket.incomeOnShareMarket"
              render={({ field }) => (
                <FormItem>
                  <FieldBox label="Income on share market">
                    <FormControl>
                      <Input type="number" placeholder="Enter amount" {...field} className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent" />
                    </FormControl>
                  </FieldBox>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="leading-none font-semibold">Spouse and Family Information</p>
          <p className="text-muted-foreground text-sm">
            Provide details about your spouse and dependents to ensure accurate assessment of your family tax situation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
          <FormField
            control={form.control}
            name="spouse.hasSpouseForFullYear"
            render={({ field }) => (
              <FormItem>
                <FieldBox label="Did you have a spouse throughout the full financial year?">
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="w-full border-0 shadow-none p-0 h-auto focus:ring-0 focus-visible:ring-0">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="yes">Yes</SelectItem>
                      <SelectItem value="no">No</SelectItem>
                    </SelectContent>
                  </Select>
                </FieldBox>
                <FormMessage />
              </FormItem>
            )}
          />

          {form.watch("spouse.hasSpouseForFullYear") === "yes" && (
            <>
              <FormField
                control={form.control}
                name="spouse.firstName"
                render={({ field }) => (
                  <FormItem>
                    <FieldBox label="Spouse's first name">
                      <FormControl>
                        <Input placeholder="Enter first name" {...field} className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent" />
                      </FormControl>
                    </FieldBox>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="spouse.lastName"
                render={({ field }) => (
                  <FormItem>
                    <FieldBox label="Spouse's last name">
                      <FormControl>
                        <Input placeholder="Enter last name" {...field} className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent" />
                      </FormControl>
                    </FieldBox>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="spouse.dateOfBirth"
                render={({ field }) => (
                  <FormItem>
                    <FieldBox label="Spouse's date of birth">
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant="ghost"
                              className={cn(
                                "w-full p-0 h-auto text-left font-normal justify-start hover:bg-transparent",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value ? format(field.value, "PPP") : <span>Select a date</span>}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            captionLayout="dropdown"
                            selected={field.value ?? undefined}
                            onSelect={field.onChange}
                            disabled={(date) =>
                              date > new Date() || date < new Date("1900-01-01")
                            }
                            autoFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </FieldBox>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="spouse.numberOfChildren"
                render={({ field }) => (
                  <FormItem>
                    <FieldBox label="Number of children">
                      <FormControl>
                        <Input type="number" placeholder="Enter number of children" {...field} className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent" />
                      </FormControl>
                    </FieldBox>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="spouse.taxFileNumber"
                render={({ field }) => (
                  <FormItem>
                    <FieldBox label="Spouse's tax file number">
                      <FormControl>
                        <Input type="number" placeholder="Enter tax file number" {...field} className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent" />
                      </FormControl>
                    </FieldBox>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="spouse.hasResidency"
                render={({ field }) => (
                  <FormItem>
                    <FieldBox label="Does your spouse hold Australian residency?">
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger className="w-full border-0 shadow-none p-0 h-auto focus:ring-0 focus-visible:ring-0">
                            <SelectValue placeholder="Select an option" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="yes">Yes</SelectItem>
                          <SelectItem value="no">No</SelectItem>
                        </SelectContent>
                      </Select>
                    </FieldBox>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="spouse.taxableIncome"
                render={({ field }) => (
                  <FormItem>
                    <FieldBox label="What is your Spouse Taxable Income?">
                      <FormControl>
                        <Input type="number" placeholder="Enter amount" {...field} className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent" />
                      </FormControl>
                    </FieldBox>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
