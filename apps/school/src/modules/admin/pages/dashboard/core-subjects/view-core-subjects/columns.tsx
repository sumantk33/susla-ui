import {
  Button,
  type ColumnDef,
  DataTableColumnHeader,
  formatDate,
} from "@core/ui";
import { Edit } from "lucide-react";

export interface CoreSubjectType {
  id: string;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
}

export const coreSubjectsColumns = (
  handleRowAction: (id: string) => void
): ColumnDef<CoreSubjectType>[] => {
  return [
    {
      accessorKey: "name",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Name" />
      ),
      meta: {
        label: "Name",
      },
    },
    {
      accessorKey: "description",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Description" />
      ),
      meta: {
        label: "Description",
      },
    },
    {
      accessorKey: "created_at",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Created At" />
      ),
      cell: ({ row }) => {
        return formatDate(new Date(row.original.created_at), "yyyy-MM-dd");
      },
      meta: {
        label: "Created At",
      },
    },
    {
      accessorKey: "updated_at",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Updated At" />
      ),
      cell: ({ row }) => {
        return formatDate(new Date(row.original.updated_at), "yyyy-MM-dd");
      },
      meta: {
        label: "Updated At",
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
            onClick={() => handleRowAction(row.original.id)}
          >
            <Edit />
          </Button>
        );
      },
    },
  ];
};
