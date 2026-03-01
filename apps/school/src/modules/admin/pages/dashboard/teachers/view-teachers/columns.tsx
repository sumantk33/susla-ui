import {
  AlertDialogAction,
  AlertDialogFooter,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTrigger,
  Button,
  DataTableColumnHeader,
  type ColumnDef,
  AlertDialogCancel,
  LoadingButton,
} from "@core/ui";
import type { TeacherType } from "../create-teachers/utils";
import { Edit, Trash2 } from "lucide-react";

export const teachersColumns = (
  handleUpdate: (id: string) => void,
  handleDelete: (id: string) => void,
  loading: boolean,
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
          <div className="flex justify-center items-center gap-2">
            <Button
              variant="ghost"
              onClick={() => handleUpdate(row.original.user_id)}
              className="w-10"
            >
              <Edit />
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" className="w-10">
                  <Trash2 className="text-red-500" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>
                    Are you sure you want to delete this teacher?
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    This will delete the teacher and all the data associated
                    with it.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction asChild>
                    <LoadingButton
                      variant="destructive"
                      loading={loading}
                      onClick={() => handleDelete(row.original.user_id)}
                    >
                      Continue
                    </LoadingButton>
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        );
      },
    },
  ];
};
