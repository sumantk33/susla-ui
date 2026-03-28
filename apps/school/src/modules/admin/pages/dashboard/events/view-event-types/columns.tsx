import type { EventType } from "@/types/event";
import {
  Badge,
  DataTableColumnHeader,
  formatDate,
  type ColumnDef,
  EventBadge,
  Button,
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogHeader,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  LoadingButton,
  AlertDialogAction,
} from "@core/ui";
import { Edit, Trash2 } from "lucide-react";

export const eventTypesColumns = (
  handleRowAction: (id: string) => void,
  handleDeleteEventType: (id: string) => void,
  loadingDeleteEventType: boolean,
): ColumnDef<EventType>[] => [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Name" />
    ),
  },
  {
    accessorKey: "code",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Code" />
    ),
    cell: ({ row }) => {
      return (
        <EventBadge color={row.original.color}>{row.original.code}</EventBadge>
      );
    },
  },
  {
    accessorKey: "color",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Color" />
    ),
    cell: ({ row }) => {
      return (
        <div
          className="w-6 h-6 rounded-sm "
          style={{ backgroundColor: row.original.color }}
        ></div>
      );
    },
  },
  {
    accessorKey: "is_system",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="System Event" />
    ),
    cell: ({ row }) => {
      return (
        <Badge variant={row.original.is_system ? "default" : "outline"}>
          {row.original.is_system ? "Yes" : "No"}
        </Badge>
      );
    },
    meta: {
      label: "System Event",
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
      if (row.original.is_system)
        return <div className="w-full text-center">-</div>;
      return (
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="ghost"
            onClick={() => handleRowAction(row.original.id)}
          >
            <Edit />
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost">
                <Trash2 className="text-red-500" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  Are you sure you want to delete this event type?
                </AlertDialogTitle>
                <AlertDialogDescription>
                  This will delete the event type and all the data associated
                  with it.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction asChild>
                  <LoadingButton
                    variant="destructive"
                    loading={loadingDeleteEventType}
                    onClick={() => handleDeleteEventType(row.original.id)}
                  >
                    Delete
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
