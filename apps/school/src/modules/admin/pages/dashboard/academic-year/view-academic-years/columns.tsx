import {
  Badge,
  Button,
  type ColumnDef,
  DataTableColumnHeader,
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
  LoadingButton,
} from "@core/ui";
import { Edit } from "lucide-react";

export interface AcademicYearType {
  id: string;
  start_year: string;
  end_year: string;
  is_active: boolean;
}

export const academicYearsColumns = (
  handleRowAction: (id: string) => void,
  loading: boolean
): ColumnDef<AcademicYearType>[] => {
  return [
    {
      accessorKey: "start_year",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Start Year" />
      ),
      meta: {
        label: "Start Year",
      },
    },
    {
      accessorKey: "end_year",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="End Year" />
      ),
      meta: {
        label: "End Year",
      },
    },
    {
      accessorKey: "is_active",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Active Status" />
      ),
      cell: ({ row }) => {
        if (row.original.is_active) {
          return <Badge variant="default">Active</Badge>;
        }
        return <Badge variant="outline">Inactive</Badge>;
      },
      meta: {
        label: "Active Status",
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
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" className="w-full">
                <Edit />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  Are you sure you want to make this academic year active?
                </AlertDialogTitle>
                <AlertDialogDescription>
                  This will make the academic year active and all the students
                  will be assigned to this academic year.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction asChild>
                  <LoadingButton
                    variant="ghost"
                    loading={loading}
                    onClick={() => handleRowAction(row.original.id)}
                  >
                    Continue
                  </LoadingButton>
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        );
      },
    },
  ];
};
