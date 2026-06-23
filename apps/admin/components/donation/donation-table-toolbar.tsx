"use client";

import React from "react";
import { Input } from "@workspace/ui/components/input";
import { useDebounce } from "@workspace/ui/hooks/use-debounce";

import { Table } from "@tanstack/react-table";

import { donationColumnHeaderMaps } from "@/constants/donation/donation-column-headers";
import { DataTableViewOptions } from "@/components/shared/data-table-view-options";

interface DonationTableToolbarProps<TData> {
  table: Table<TData>;
  onSearchChange: (value: string) => void;
}

export function DonationTableToolbar<TData>({
  table,
  onSearchChange,
}: DonationTableToolbarProps<TData>) {
  const [searchText, setSearchText] = React.useState("");
  const debouncedSearch = useDebounce(searchText);

  React.useEffect(() => {
    onSearchChange(debouncedSearch);
  }, [debouncedSearch, onSearchChange]);

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <Input
          placeholder="Search by name, email, or event..."
          className="w-full sm:w-auto sm:min-w-72"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </div>
      <div className="flex items-center gap-2">
        <DataTableViewOptions
          table={table}
          columnHeaderMaps={donationColumnHeaderMaps}
        />
      </div>
    </div>
  );
}
