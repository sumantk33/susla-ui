import { Button, DataTableColumnHeader, type ColumnDef } from "@core/ui";
import { Edit } from "lucide-react";

export interface SubjectType {
  id: string;
  core_subject_id: string;
  core_subject_name: string;
  class_id: string;
  class_name: string;
  section: string;
  academic_year_id: string;
  academic_year_name: string;
  teacher_in_charge_id: string;
  teacher_name: string;
  total_students_enrolled: number;
}

export const subjectsColumns = (
  handleRowAction: (id: string) => void
): ColumnDef<SubjectType>[] => {
  return [
    {
      accessorKey: "core_subject_name",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Core Subject" />
      ),
      meta: {
        label: "Core Subject",
      },
    },
    {
      accessorKey: "class_name",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Class" />
      ),
      meta: {
        label: "Class",
      },
    },
    {
      accessorKey: "section",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Section" />
      ),
      meta: {
        label: "Section",
      },
    },
    {
      accessorKey: "academic_year_name",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Academic Year" />
      ),
      meta: {
        label: "Academic Year",
      },
    },
    {
      accessorKey: "teacher_name",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Teacher" />
      ),
      meta: {
        label: "Teacher",
      },
    },
    {
      accessorKey: "total_students_enrolled",
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title="Total Students Enrolled"
        />
      ),
      meta: {
        label: "Total Students Enrolled",
      },
    },
    {
      accessorKey: "actions",
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title="Actions"
          className="text-center"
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
