import { Column } from "@tanstack/react-table";
import { ArrowDownIcon, ArrowUpIcon, ArrowUpDownIcon } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { Button } from "@workspace/ui/components/button";

import { cn } from "@workspace/ui/lib/utils";

interface DataTableColumnHeaderProps<TData, TValue>
  extends React.HTMLAttributes<HTMLDivElement> {
  column: Column<TData, TValue>;
  columnHeaderMaps: Map<string, string>;
}

export function DataTableColumnHeader<TData, TValue>({
  column,
  columnHeaderMaps,
  className,
}: DataTableColumnHeaderProps<TData, TValue>) {
  if (!column.getCanSort()) {
    return (
      <div className={cn(className)}>
        {columnHeaderMaps.get(column.id) ?? "-"}
      </div>
    );
  }

  return (
    <div className={cn("flex items-center space-x-2", className)}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            size="sm"
            variant="ghost"
            className="-ml-3 h-8 data-[state=open]:bg-accent"
          >
            <span>{columnHeaderMaps.get(column.id) ?? "-"}</span>

            {column.getIsSorted() === "desc" ? (
              <ArrowDownIcon className="size-3.5" />
            ) : column.getIsSorted() === "asc" ? (
              <ArrowUpIcon className="size-3.5" />
            ) : (
              <ArrowUpDownIcon className="size-3.5" />
            )}
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="start">
          {column.getCanSort() && (
            <>
              <DropdownMenuItem onClick={() => column.clearSorting()}>
                <ArrowUpDownIcon className="mr-2 size-3.5 text-muted-foreground" />
                Default
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => column.toggleSorting(false)}>
                <ArrowUpIcon className="mr-2 size-3.5 text-muted-foreground" />
                Asc
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => column.toggleSorting(true)}>
                <ArrowDownIcon className="mr-2 size-3.5 text-muted-foreground" />
                Desc
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
