import { Button, DataTableColumnHeader, type ColumnDef } from "@core/ui";
import type { TeacherType } from "../create-teachers/utils";
import { Edit } from "lucide-react";

export const teachersColumns = (
  handleRowAction: (id: string) => void,
): ColumnDef<TeacherType>[] => {
  return [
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
            onClick={() => handleRowAction(row.original.user_id)}
          >
            <Edit />
          </Button>
        );
      },
    },
  ];
};
