import {
  Badge,
  Checkbox,
  DataTableColumnHeader,
  type ColumnDef,
} from "@core/ui";
import type { TeacherMockType } from "./mock";

export interface TeacherType {
  user_id: string;
  first_name: string;
  last_name: string;
}

// Color palette for class badges - ensures consistent colors for the same class name
const classColors = [
  "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900 dark:text-blue-200 dark:border-blue-800",
  "bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-800",
  "bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900 dark:text-purple-200 dark:border-purple-800",
  "bg-pink-100 text-pink-800 border-pink-200 dark:bg-pink-900 dark:text-pink-200 dark:border-pink-800",
  "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-800",
  "bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-900 dark:text-indigo-200 dark:border-indigo-800",
  "bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900 dark:text-orange-200 dark:border-orange-800",
  "bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-900 dark:text-teal-200 dark:border-teal-800",
  "bg-red-100 text-red-800 border-red-200 dark:bg-red-900 dark:text-red-200 dark:border-red-800",
  "bg-cyan-100 text-cyan-800 border-cyan-200 dark:bg-cyan-900 dark:text-cyan-200 dark:border-cyan-800",
];

/**
 * Get a consistent color for a class name
 * The same class name will always return the same color
 */
function getClassColor(className: string): string {
  // Simple hash function to deterministically map class names to colors
  let hash = 0;
  for (let i = 0; i < className.length; i++) {
    const char = className.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return classColors[Math.abs(hash) % classColors.length];
}

export const teachersColumns: ColumnDef<TeacherMockType>[] = [
  {
    accessorKey: "firstName",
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
          First Name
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
          {row.renderValue("firstName")}
        </div>
      );
    },
    meta: {
      label: "First Name",
    },
  },
  {
    accessorKey: "lastName",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Last Name" />
    ),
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
    accessorKey: "contactNumber",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Contact Number" />
    ),
  },
  {
    accessorKey: "classes",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Assigned Classes" />
    ),
    cell: ({ row }) => {
      const classes: string[] = row.original.classes;
      return (
        <div className="flex gap-4 items-center overflow-auto">
          {classes.map((cls: string) => (
            <Badge key={cls} variant="outline" className={getClassColor(cls)}>
              {cls}
            </Badge>
          ))}
        </div>
      );
    },
  },
  {
    accessorKey: "assignedHours",
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        className="text-center"
        title="Assigned Hours"
        tooltip="The total number of hours assigned to the teacher per week."
      />
    ),
    cell: ({ row }) => {
      return <div className="text-center">{row.original.assignedHours}</div>;
    },
  },
];
