import { DataTableColumnHeader, type ColumnDef } from "@core/ui";
import type { StudentMockType } from "./mock";

export type MyClassType = {
  class_id: string;
  class_name: string;
  section: string;
  core_subject_name: string;
  total_students_enrolled: number;
  take_attendance: boolean;
};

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
