import { Checkbox, DataTableColumnHeader, type ColumnDef } from "@core/ui";
import type { OrgMockType } from "./mock";

export const orgsColumns: ColumnDef<OrgMockType>[] = [
  {
    accessorKey: "name",
    header: ({ table }) => {
      return (
        <div className="flex gap-4 items-center">
          <Checkbox
            checked={
              table.getIsAllPageRowsSelected() ||
              (table.getIsSomePageRowsSelected() && "indeterminate")
            }
            onCheckedChange={(value) =>
              table.toggleAllPageRowsSelected(!!value)
            }
            aria-label="Select all"
          />
          Name
        </div>
      );
    },
    cell: ({ row }) => {
      return (
        <div className="flex gap-4 items-center">
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label="Select row"
          />
          {row.renderValue("name")}
        </div>
      );
    },
    meta: {
      label: "Name",
    },
  },
  {
    accessorKey: "domain",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Domain" />
    ),
  },
  {
    accessorKey: "contactNumber",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Contact Number" />
    ),
  },
];
