"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { DataTableFacetedFilter } from "@/components/shared/data-table-faceted-filter";
import { LoanInquiryTableSearchInput } from "@/components/taxation/loan-inquiry-table-search-input";
import { FiscalYearFilter } from "@/components/shared/fiscal-year-filter";

import { loanInquiryColumnHeaderMaps } from "@/constants/taxation/loan-inquiry-column-headers";

const sourceOptions = [
  { label: "Consultation", value: "consultation" },
  { label: "Loan Category", value: "loan_category" },
];

const loanTypeOptions = [
  { label: "Home", value: "Home" },
  { label: "Car", value: "Car" },
  { label: "Personal", value: "Personal" },
  { label: "Commercial Loans", value: "Commercial Loans" },
  { label: "Property Loan Investment", value: "Property Loan Investment" },
  { label: "SMSF Loan", value: "SMSF Loan" },
  { label: "Refinance", value: "Refinance" },
  { label: "New Home Loan", value: "New Home Loan" },
];

interface LoanInquiryTableToolbarProps<TData> {
  table: Table<TData>;
  fiscalYearFilter?: string[];
  onFiscalYearFilterChange?: (value: string[]) => void;
}

export function LoanInquiryTableToolbar<TData>({
  table,
  fiscalYearFilter = [],
  onFiscalYearFilterChange,
}: LoanInquiryTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <LoanInquiryTableSearchInput
          column={table.getColumn("name")}
        />
        {table.getColumn("source") && (
          <DataTableFacetedFilter
            column={table.getColumn("source")}
            title="Source"
            options={sourceOptions}
          />
        )}
        {table.getColumn("loanType") && (
          <DataTableFacetedFilter
            column={table.getColumn("loanType")}
            title="Loan Type"
            options={loanTypeOptions}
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
          columnHeaderMaps={loanInquiryColumnHeaderMaps}
        />
      </div>
    </div>
  );
}
