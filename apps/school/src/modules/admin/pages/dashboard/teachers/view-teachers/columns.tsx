import { DataTableColumnHeader, type ColumnDef } from "@core/ui";
import type { TeacherType } from "../create-teachers/utils";

export const teachersColumns: ColumnDef<TeacherType>[] = [
  {
    accessorKey: "full_name",
    header: () => {
      return <>Name</>;
    },
    cell: ({ row }) => {
      return <>{row.renderValue("full_name")}</>;
    },
    meta: {
      label: "Name",
    },
  },
  {
    accessorKey: "designation",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Designation" />
    ),
  },
  {
    accessorKey: "email",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Email" />
    ),
  },
  {
    accessorKey: "contact_number",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Contact Number" />
    ),
    meta: {
      label: "Contact Number",
    },
  },
];
