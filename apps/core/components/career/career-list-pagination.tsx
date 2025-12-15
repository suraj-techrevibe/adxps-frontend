import React from "react";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@workspace/ui/components/pagination";

type CareerPaginationProps = {
  page: number;
  totalPages: number;
  searchParams: {
    department?: string | string[];
    page?: string | string[];
    limit?: string | string[];
  };
};

export function CareerPagination({
  page,
  totalPages,
  searchParams,
}: CareerPaginationProps) {
  function buildPageHref(newPage: number) {
    const params = new URLSearchParams();

    Object.entries(searchParams).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach((v) => params.append(key, v));
      } else if (typeof value === "string") {
        params.set(key, value);
      }
    });
    params.set("page", newPage.toString());

    const queryString = params.toString();
    return `/careers${queryString ? `?${queryString}` : ""}`;
  }

  return (
    <div className="mt-8">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href={buildPageHref(page - 1)}
              aria-disabled={page === 1}
              className={
                page === 1 ? "pointer-events-none opacity-50" : undefined
              }
            />
          </PaginationItem>

          {Array.from({ length: totalPages }).map((_, i) => {
            return (
              <PaginationItem key={i}>
                <PaginationLink
                  href={buildPageHref(i + 1)}
                  isActive={page === i + 1}
                >
                  {i + 1}
                </PaginationLink>
              </PaginationItem>
            );
          })}

          <PaginationItem>
            <PaginationNext
              href={buildPageHref(page + 1)}
              aria-disabled={page === totalPages}
              className={
                page === totalPages
                  ? "pointer-events-none opacity-50"
                  : undefined
              }
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
