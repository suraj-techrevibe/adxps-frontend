import * as React from "react";
import { Column } from "@tanstack/react-table";
import { CheckIcon, PlusCircleIcon } from "lucide-react";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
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

interface DataTableFacetedFilterProps<TData, TValue> {
  column?: Column<TData, TValue>;
  title?: string;
  options: {
    label: string;
    value: string;
    icon?: React.ComponentType<{ className?: string }>;
    className?: string;
  }[];
  selectedValues?: string[];
  onSelectionChange?: (values: string[]) => void;
}

export function DataTableFacetedFilter<TData, TValue>({
  column,
  title,
  options,
  selectedValues: controlledSelectedValues,
  onSelectionChange,
}: DataTableFacetedFilterProps<TData, TValue>) {
  const isControlled =
    controlledSelectedValues !== undefined && onSelectionChange !== undefined;
  const selectedValues = new Set(
    isControlled
      ? controlledSelectedValues
      : (column?.getFilterValue() as string[])
  );

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="default">
          <PlusCircleIcon />
          {title}
          {selectedValues.size > 0 && (
            <div className="rounded-full text-[10px] bg-primary text-background size-4 flex justify-center items-center">
              {selectedValues.size}
            </div>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-60 p-0" align="start">
        <Command>
          <CommandInput placeholder={`Search ${title?.toLowerCase()}`} />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>

            <CommandGroup>
              {options.map((option) => {
                const isSelected = selectedValues.has(option.value);

                return (
                  <CommandItem
                    key={option.value}
                    onSelect={() => {
                      if (isSelected) {
                        selectedValues.delete(option.value);
                      } else {
                        selectedValues.add(option.value);
                      }
                      const filterValues = Array.from(selectedValues);
                      if (isControlled) {
                        onSelectionChange(filterValues);
                      } else {
                        column?.setFilterValue(
                          filterValues.length ? filterValues : undefined
                        );
                      }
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
                    <span>{option.label}</span>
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
                  onSelect={() => {
                    if (isControlled) {
                      onSelectionChange([]);
                    } else {
                      column?.setFilterValue(undefined);
                    }
                  }}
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
