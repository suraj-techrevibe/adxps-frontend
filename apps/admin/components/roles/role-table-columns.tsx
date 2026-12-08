"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@workspace/ui/components/badge";
import { Checkbox } from "@workspace/ui/components/checkbox";
import { DataTableColumnHeader } from "@/components/shared/data-table-column-header";
import { format } from "date-fns";
import { RoleTableRowActions } from "./role-table-row-actions";
import type { AdminRole } from "@/store/api/role-api";

const columnHeaderMaps = new Map([
  ["name", "Role Name"],
  ["description", "Description"],
  ["permissions", "Permissions"],
  ["modules", "Modules"],
  ["isStatic", "Type"],
  ["createdAt", "Created At"],
]);

export const roleTableColumns: ColumnDef<AdminRole>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
        className="translate-y-[2px]"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
        className="translate-y-[2px]"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} columnHeaderMaps={columnHeaderMaps} title="Role Name" />
    ),
    cell: ({ row }) => <div className="font-medium">{row.getValue("name")}</div>,
  },
  {
    accessorKey: "description",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} columnHeaderMaps={columnHeaderMaps} title="Description" />
    ),
    cell: ({ row }) => (
      <div className="max-w-[300px] truncate">{row.getValue("description") || "No description"}</div>
    ),
  },
  {
    accessorKey: "permissions",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} columnHeaderMaps={columnHeaderMaps} title="Permissions" />
    ),
    cell: ({ row }) => {
      const permissions = row.getValue("permissions") as string[];
      return (
        <div className="flex flex-wrap gap-1">
          <Badge variant="outline">{permissions.length} Permissions</Badge>
        </div>
      );
    },
  },
  {
    accessorKey: "modules",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} columnHeaderMaps={columnHeaderMaps} title="Modules" />
    ),
    cell: ({ row }) => {
      const modules = row.getValue("modules") as string[];
      return (
        <div className="flex flex-wrap gap-1">
          {modules.map((m) => (
            <Badge key={m} variant="secondary" className="text-[10px] uppercase">
              {m}
            </Badge>
          ))}
          {modules.length === 0 && <span className="text-muted-foreground text-xs">All Modules</span>}
        </div>
      );
    },
  },
  {
    accessorKey: "isStatic",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} columnHeaderMaps={columnHeaderMaps} title="Type" />
    ),
    cell: ({ row }) => (
      <Badge variant={row.getValue("isStatic") ? "default" : "outline"}>
        {row.getValue("isStatic") ? "System" : "Custom"}
      </Badge>
    ),
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} columnHeaderMaps={columnHeaderMaps} title="Created At" />
    ),
    cell: ({ row }) => {
      const createdAt = row.getValue("createdAt") as string | number | Date;
      return (
        <div className="text-xs text-muted-foreground">
          {createdAt ? format(new Date(createdAt), "PPP") : "N/A"}
        </div>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => <RoleTableRowActions row={row} editPath={`/roles/${row.original.id}/edit`} />,
  },
];
