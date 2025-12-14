import { Checkbox, type ColumnDef, DataTableColumnHeader } from "@core/ui";
import type { ClassMockType } from "./mock";

export const classesColumns: ColumnDef<ClassMockType>[] = [
  {
    accessorKey: "class",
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
          Class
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
          {row.renderValue("class")}
        </div>
      );
    },
    meta: {
      label: "Class",
    },
  },
  {
    accessorKey: "section",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Section" />
    ),
  },
  {
    accessorKey: "classTeacherName",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Class Teacher Name" />
    ),
  },
];
