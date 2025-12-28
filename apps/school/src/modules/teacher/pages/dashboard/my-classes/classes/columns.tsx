import { DataTableColumnHeader, type ColumnDef } from "@core/ui";
import type { StudentMockType } from "./mock";

export const columns: ColumnDef<StudentMockType>[] = [
  {
    accessorKey: "usn",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="USN" />
    ),
  },
  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Name" />
    ),
  },
];
