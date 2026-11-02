import React from "react";
import Link from "next/link";

import { Button } from "@workspace/ui/components/button";

import { careerDepartments } from "@/constants/career-departments";

type CareerDepartmentFilterProps = {
  filters: {
    department: string;
  };
};

export function CareerDepartmentFilter({
  filters,
}: CareerDepartmentFilterProps) {
  return (
    <div className="flex flex-row flex-wrap gap-2 items-center justify-center">
      <Link href="/careers" prefetch={false}>
        <Button
          size="sm"
          variant={filters.department === "" ? "default" : "outline"}
          className="rounded-full cursor-pointer"
        >
          All
        </Button>
      </Link>

      {careerDepartments.map((item) => (
        <Link
          key={item.value}
          href={`/careers?department=${item.value}`}
          prefetch={false}
        >
          <Button
            size="sm"
            variant={filters.department === item.value ? "default" : "outline"}
            className="rounded-full cursor-pointer"
          >
            {item.label}
          </Button>
        </Link>
      ))}
    </div>
  );
}
