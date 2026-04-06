import { type ColumnDef, DataTableColumnHeader } from "@core/ui";
import { CLASS_FILTER_OPTIONS } from "../../utils";
import type { StudentType } from "@/types/student";

export const columns: ColumnDef<StudentType>[] = [
  {
    accessorKey: "usn",
    header: () => {
      return <>USN</>;
    },
    cell: ({ row }) => {
      return <>{row.renderValue("usn")}</>;
    },
    meta: {
      label: "USN",
    },
  },
  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Name" />
    ),
  },
  {
    accessorKey: "class_name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Class" />
    ),
    // enableColumnFilter: true,
    enableSorting: true,
    meta: {
      label: "Class",
      filterOptions: CLASS_FILTER_OPTIONS,
    },
  },
  {
    accessorKey: "section",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Section" />
    ),
  },
  {
    accessorKey: "year_of_admission",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Year of Admission" />
    ),
    meta: {
      label: "Year of Admission",
    },
  },
  {
    accessorKey: "contact",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Contact" />
    ),
    meta: {
      label: "Contact",
    },
  },
  // {
  //   accessorKey: "",
  //   header: () => <div className="text-right">Amount</div>,
  //   cell: ({ row }) => {
  //     const amount = parseFloat(row.getValue("amount"));
  //     const formatted = new Intl.NumberFormat("en-US", {
  //       style: "currency",
  //       currency: "USD",
  //     }).format(amount);

  //     return <div className="text-right">{formatted}</div>;
  //   },
  // },
  // {
  //   id: "actions",
  //   cell: ({ row }) => {
  //     const payment = row.original;

  //     return (
  //       <DropdownMenu>
  //         <DropdownMenuTrigger asChild>
  //           <Button variant="ghost" className="h-8 p-0 ml-auto w-full">
  //             <span className="sr-only">Open menu</span>
  //             <MoreHorizontal className="h-4 w-4" />
  //           </Button>
  //         </DropdownMenuTrigger>
  //         <DropdownMenuContent align="end">
  //           <DropdownMenuLabel>Actions</DropdownMenuLabel>
  //           <DropdownMenuItem
  //             onClick={() => navigator.clipboard.writeText(payment.id)}
  //           >
  //             Copy payment ID
  //           </DropdownMenuItem>
  //           <DropdownMenuSeparator />
  //           <DropdownMenuItem>View customer</DropdownMenuItem>
  //           <DropdownMenuItem>View payment details</DropdownMenuItem>
  //         </DropdownMenuContent>
  //       </DropdownMenu>
  //     );
  //   },
  // },
];
