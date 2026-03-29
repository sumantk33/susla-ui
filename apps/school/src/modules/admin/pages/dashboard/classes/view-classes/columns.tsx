import { Button, type ColumnDef, DataTableColumnHeader } from "@core/ui";
import { Edit } from "lucide-react";

export interface ClassType {
  name: string;
  division: string;
  teacher_in_charge?: string;
  is_active: boolean;
  class_id: string;
}

export const classesColumns = (
  handleRowAction: (class_id: string) => void,
): ColumnDef<ClassType>[] => {
  return [
    {
      accessorKey: "name",
      header: () => {
        return <>Class</>;
      },
      cell: ({ row }) => {
        return <>{row.renderValue("name")}</>;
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
      accessorKey: "teacher_in_charge",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Class Teacher Name" />
      ),
    },
    {
      id: "actions",
      header: ({ column }) => (
        <DataTableColumnHeader
          className="text-center"
          column={column}
          title="Actions"
        />
      ),
      cell: ({ row }) => {
        return (
          <Button
            variant="ghost"
            className="w-full"
            onClick={() => handleRowAction(row.original.class_id)}
          >
            <Edit />
          </Button>
        );
      },
    },
  ];
};
