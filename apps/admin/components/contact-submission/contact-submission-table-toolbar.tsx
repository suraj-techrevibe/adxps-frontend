"use client";

import { Table } from "@tanstack/react-table";
import { Search } from "lucide-react";
import { Input } from "@workspace/ui/components/input";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { DataTableFacetedFilter } from "@/components/shared/data-table-faceted-filter";
import { FiscalYearFilter } from "@/components/shared/fiscal-year-filter";
import { contactSubmissionColumnHeaderMaps } from "@/constants/contact-submission-column-headers";
import { bookingWorkflowStatuses } from "@/constants/shared/booking-workflow-statuses";

const moduleOptions = [
  { label: "Core", value: "CORE" },
  { label: "Taxation", value: "TAXATION" },
  { label: "Travel", value: "TRAVEL" },
  { label: "Consult", value: "CONSULT" },
  { label: "Event", value: "EVENT" },
];

const workflowStatusOptions = bookingWorkflowStatuses.map((s) => ({
  label: s.label,
  value: s.value,
}));

interface ContactSubmissionTableToolbarProps<TData> {
  table: Table<TData>;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  fiscalYearFilter?: string[];
  onFiscalYearFilterChange?: (value: string[]) => void;
}

export function ContactSubmissionTableToolbar<TData>({
  table,
  searchQuery = "",
  onSearchChange,
  fiscalYearFilter = [],
  onFiscalYearFilterChange,
}: ContactSubmissionTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search submissions..."
            value={searchQuery}
            onChange={(event) => onSearchChange?.(event.target.value)}
            className="pl-8"
          />
        </div>
        {table.getColumn("module") && (
          <DataTableFacetedFilter
            column={table.getColumn("module")}
            title="Module"
            options={moduleOptions}
          />
        )}
        {table.getColumn("workflow_status") && (
          <DataTableFacetedFilter
            column={table.getColumn("workflow_status")}
            title="Status"
            options={workflowStatusOptions}
          />
        )}

        <FiscalYearFilter
          value={fiscalYearFilter}
          onChange={onFiscalYearFilterChange || (() => {})}
        />
      </div>

      <div className="flex items-center gap-2">
        <DataTableViewOptions
          table={table}
          columnHeaderMaps={contactSubmissionColumnHeaderMaps}
        />
      </div>
    </div>
  );
}
