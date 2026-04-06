import { DataTableColumnHeader, type ColumnDef } from "@core/ui";
import type { OrgType } from "@/types/org";

export const orgsColumns: ColumnDef<OrgType>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title="Name" />;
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
    accessorKey: "contact",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Contact Number" />
    ),
  },
];
