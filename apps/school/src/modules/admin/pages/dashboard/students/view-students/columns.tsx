// "use client";

// import {
//   Button,
//   DropdownMenu,
//   DropdownMenuLabel,
//   DropdownMenuContent,
//   DropdownMenuTrigger,
//   type ColumnDef,
//   DropdownMenuItem,
//   Checkbox,
//   DataTableColumnHeader,
//   DropdownMenuSeparator,
// } from "@core/ui";
// import { MoreHorizontal } from "lucide-react";

// // This type is used to define the shape of our data.
// // You can use a Zod schema here if you want.
// export type Payment = {
//   id: string;
//   amount: number;
//   status: "pending" | "processing" | "success" | "failed";
//   email: string;
// };

// export const columns: ColumnDef<Payment>[] = [
//   {
//     accessorKey: "status",
//     header: ({ table }) => {
//       return (
//         <div className="flex gap-4 items-center">
//           <Checkbox
//             checked={
//               table.getIsAllPageRowsSelected() ||
//               (table.getIsSomePageRowsSelected() && "indeterminate")
//             }
//             onCheckedChange={(value) =>
//               table.toggleAllPageRowsSelected(!!value)
//             }
//             aria-label="Select all"
//           />
//           Status
//         </div>
//       );
//     },
//     cell: ({ row }) => {
//       return (
//         <div className="flex gap-4 items-center">
//           <Checkbox
//             checked={row.getIsSelected()}
//             onCheckedChange={(value) => row.toggleSelected(!!value)}
//             aria-label="Select row"
//           />
//           {row.renderValue("status")}
//         </div>
//       );
//     },
//   },

//   {
//     accessorKey: "email",
//     header: ({ column }) => (
//       <DataTableColumnHeader column={column} title="Email" />
//     ),
//   },
//   {
//     accessorKey: "amount",
//     header: () => <div className="text-right">Amount</div>,
//     cell: ({ row }) => {
//       const amount = parseFloat(row.getValue("amount"));
//       const formatted = new Intl.NumberFormat("en-US", {
//         style: "currency",
//         currency: "USD",
//       }).format(amount);

//       return <div className="text-right">{formatted}</div>;
//     },
//   },
//   {
//     id: "actions",
//     cell: ({ row }) => {
//       const payment = row.original;

//       return (
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button variant="ghost" className="h-8 p-0 ml-auto w-full">
//               <span className="sr-only">Open menu</span>
//               <MoreHorizontal className="h-4 w-4" />
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent align="end">
//             <DropdownMenuLabel>Actions</DropdownMenuLabel>
//             <DropdownMenuItem
//               onClick={() => navigator.clipboard.writeText(payment.id)}
//             >
//               Copy payment ID
//             </DropdownMenuItem>
//             <DropdownMenuSeparator />
//             <DropdownMenuItem>View customer</DropdownMenuItem>
//             <DropdownMenuItem>View payment details</DropdownMenuItem>
//           </DropdownMenuContent>
//         </DropdownMenu>
//       );
//     },
//   },
// ];

import {
  // Button,
  // DropdownMenu,
  // DropdownMenuLabel,
  // DropdownMenuContent,
  // DropdownMenuTrigger,
  type ColumnDef,
  // DropdownMenuItem,
  Checkbox,
  DataTableColumnHeader,
  // DropdownMenuSeparator,
} from "@core/ui";
// import { MoreHorizontal } from "lucide-react";
import type { StudentMockType } from "./mock";
import { CLASS_FILTER_OPTIONS } from "../../utils";

export const columns: ColumnDef<StudentMockType>[] = [
  {
    accessorKey: "usn",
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
          USN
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
          {row.renderValue("usn")}
        </div>
      );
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
    accessorKey: "class",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Class" />
    ),
    enableColumnFilter: true,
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
    accessorKey: "yearOfAdmission",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Year of Admission" />
    ),
    meta: {
      label: "Year of Admission",
    },
  },
  {
    accessorKey: "phone",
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
