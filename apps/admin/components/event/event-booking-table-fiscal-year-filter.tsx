"use client";

import * as React from "react";
import { CheckIcon, PlusCircleIcon } from "lucide-react";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@workspace/ui/components/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/popover";
import { Button } from "@workspace/ui/components/button";
import { cn } from "@workspace/ui/lib/utils";

interface EventBookingTableFiscalYearFilterProps {
  value: string[];
  onChange: (value: string[]) => void;
}

function generateFiscalYears(): string[] {
  const today = new Date();
  const month = today.getMonth() + 1;
  const year = today.getFullYear();
  const currentFYStart = month < 7 ? year - 1 : year;

  return Array.from({ length: 7 }, (_, i) => {
    const s = currentFYStart - i;
    return `${s}/${s + 1}`;
  });
}

export function getDefaultFiscalYear(): string {
  const today = new Date();
  const month = today.getMonth() + 1;
  const year = today.getFullYear();
  const currentFYStart = month < 7 ? year - 1 : year;
  return `${currentFYStart}/${currentFYStart + 1}`;
}

const fiscalYears = generateFiscalYears();

export function EventBookingTableFiscalYearFilter({
  value,
  onChange,
}: EventBookingTableFiscalYearFilterProps) {
  const selectedValues = new Set(value);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="default">
          <PlusCircleIcon />
          Fiscal Year
          {selectedValues.size > 0 && (
            <div className="rounded-full text-[10px] bg-primary text-background size-4 flex justify-center items-center">
              {selectedValues.size}
            </div>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-48 p-0" align="start">
        <Command>
          <CommandList>
            <CommandEmpty>No fiscal years found.</CommandEmpty>
            <CommandGroup>
              {fiscalYears.map((fy) => {
                const isSelected = selectedValues.has(fy);
                return (
                  <CommandItem
                    key={fy}
                    onSelect={() => {
                      if (isSelected) {
                        selectedValues.delete(fy);
                      } else {
                        selectedValues.add(fy);
                      }
                      onChange(Array.from(selectedValues));
                    }}
                  >
                    <div
                      className={cn(
                        "flex size-4 items-center justify-center rounded-[4px] border",
                        isSelected
                          ? "bg-primary border-primary text-primary-foreground"
                          : "border-input [&_svg]:invisible"
                      )}
                    >
                      <CheckIcon className="text-primary-foreground size-3.5" />
                    </div>
                    <span>{fy}</span>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>

          {selectedValues.size > 0 && (
            <>
              <CommandSeparator />
              <CommandGroup>
                <CommandItem
                  onSelect={() => onChange([])}
                  className="justify-center text-center"
                >
                  Clear filters
                </CommandItem>
              </CommandGroup>
            </>
          )}
        </Command>
      </PopoverContent>
    </Popover>
  );
}
