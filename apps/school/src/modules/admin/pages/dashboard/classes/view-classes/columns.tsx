import { Checkbox, type ColumnDef, DataTableColumnHeader } from "@core/ui";

export interface ClassType {
  name: string;
  division: string;
  inchargeTeacher?: string;
  is_active: boolean;
}

export const classesColumns: ColumnDef<ClassType>[] = [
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
          {row.renderValue("name")}
        </div>
      );
    },
    meta: {
      label: "Class",
    },
  },
  {
    accessorKey: "division",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Division" />
    ),
  },
  {
    accessorKey: "classTeacherName",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Class Teacher Name" />
    ),
  },
];
