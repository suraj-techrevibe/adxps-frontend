"use client";

import React, {
  useState,
  useRef,
  useCallback,
  type KeyboardEvent,
} from "react";
import { LucideProps } from "lucide-react";
import { Command as CommandPrimitive } from "cmdk";

import {
  CommandGroup,
  CommandItem,
  CommandList,
} from "@workspace/ui/components/command";
import { useFormField } from "@workspace/ui/components/form";

import {
  highlightedAirportOptions,
  airportOptions,
} from "@/constants/airport-options";
import { cn } from "@workspace/ui/lib/utils";
import { TravelAirportOption } from "@workspace/types/travel";

type AirportSearchInputProps = {
  emptyMessage: string;
  value?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
  icon?: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
  className?: string;
};

export const AirportSearchInput = ({
  placeholder,
  emptyMessage,
  value,
  onValueChange,
  disabled,
  icon,
  className,
}: AirportSearchInputProps) => {
  const { error } = useFormField();
  const inputRef = useRef<HTMLInputElement>(null);

  const [isOpen, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState<string>(value || "");

  const shouldShowHighlighted = isOpen && inputValue.trim() === "";

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      const input = inputRef.current;
      if (!input) {
        return;
      }

      if (!isOpen) {
        setOpen(true);
      }

      if (event.key === "Enter" && input.value !== "") {
        const optionToSelect = airportOptions.find(
          (option) => option.location === input.value
        );
        if (optionToSelect) {
          setInputValue(optionToSelect.code);
          onValueChange?.(optionToSelect.code);
        }
      }

      if (event.key === "Escape") {
        input.blur();
      }
    },
    [isOpen, onValueChange]
  );

  const handleBlur = useCallback(() => {
    setOpen(false);
  }, []);

  const handleInputChange = useCallback(
    (value: string) => {
      setInputValue(value);
      onValueChange?.(value);
    },
    [onValueChange]
  );

  const handleSelectOption = useCallback(
    (selectedOption: TravelAirportOption) => {
      setInputValue(selectedOption.location);
      onValueChange?.(selectedOption.location);

      setTimeout(() => {
        inputRef?.current?.blur();
      }, 0);
    },
    [onValueChange]
  );

  return (
    <CommandPrimitive onKeyDown={handleKeyDown}>
      <div
        data-slot="command-input-wrapper"
        className={cn("flex h-9 items-center gap-2 border border-input shadow-xs rounded-md px-3 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", className)}
        aria-invalid={!!error}
      >
        {icon &&
          (() => {
            const Icon = icon;
            return <Icon className="size-4 text-muted-foreground" />;
          })()}
        <CommandPrimitive.Input
          data-slot="command-input"
          ref={inputRef}
          value={inputValue}
          onValueChange={handleInputChange}
          onBlur={handleBlur}
          onFocus={() => setOpen(true)}
          placeholder={placeholder}
          disabled={disabled}
          className="placeholder:text-muted-foreground flex h-10 w-full rounded-md bg-transparent py-3 text-base md:text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>
      <div className="relative">
        <div
          className={cn(
            "animate-in fade-in-0 zoom-in-95 absolute top-1 z-10 w-full rounded-xl bg-background outline-none",
            isOpen ? "block" : "hidden"
          )}
        >
          <CommandList className="rounded-lg ring-1 ring-slate-200">
            <CommandGroup className="p-2">
              {(shouldShowHighlighted
                ? highlightedAirportOptions
                : airportOptions
              ).map((option) => {
                return (
                  <CommandItem
                    key={option.code}
                    value={option.location}
                    onMouseDown={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                    }}
                    onSelect={() => handleSelectOption(option)}
                    className="flex w-full items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-medium">{option.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {option.location}
                      </p>
                    </div>

                    <p className="font-medium">{option.code}</p>
                  </CommandItem>
                );
              })}
            </CommandGroup>
            <CommandPrimitive.Empty className="select-none rounded-sm px-2 py-6 text-center text-sm text-muted-foreground">
              {emptyMessage}
            </CommandPrimitive.Empty>
          </CommandList>
        </div>
      </div>
    </CommandPrimitive>
  );
};
