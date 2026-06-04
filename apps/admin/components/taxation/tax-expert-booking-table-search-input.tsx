"use client";

import React from "react";
import { Search } from "lucide-react";

import { Input } from "@workspace/ui/components/input";
import { useDebounce } from "@workspace/ui/hooks/use-debounce";

interface TaxExpertBookingTableSearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function TaxExpertBookingTableSearchInput({
  value,
  onChange,
}: TaxExpertBookingTableSearchInputProps) {
  const [localValue, setLocalValue] = React.useState(value);
  const debouncedValue = useDebounce(localValue);

  React.useEffect(() => {
    onChange(debouncedValue);
  }, [debouncedValue, onChange]);

  return (
    <div className="relative flex-1 max-w-sm">
      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
      <Input
        placeholder="Search by ref, email, name or phone..."
        className="w-full pl-8 sm:w-auto sm:min-w-64"
        value={localValue}
        onChange={(event) => setLocalValue(event.target.value)}
      />
    </div>
  );
}
