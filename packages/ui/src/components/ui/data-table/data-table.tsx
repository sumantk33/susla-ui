"use client";

import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  type SortingState,
  type ColumnFiltersState,
  type VisibilityState,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { useState, useEffect } from "react";
// import { Input } from "../input";
import { DataTablePagination } from "./data-table-pagination";
import { DataTableViewOptions } from "./data-table-view-options";
import type { DataTableProps } from "@/types/data-table-types";
import { DataTableSettings } from "./data-table-settings";
import { DataTableFilters } from "./data-table-filters";
import { If } from "../If";
import { Skeleton } from "../skeleton";
import { cn } from "@/lib";
import { Typography } from "../typography";

function getSkeletonClassName(index: number) {
  return cn("h-2", {
    "w-1/3": index % 3 === 1,
    "w-1/2": index % 3 === 2,
    "w-full": index % 3 === 0,
  });
}

export function DataTable<TData, TValue>({
  columns,
  data,
  pagination,
  selectAllByDefault = false,
  disableTableSettings = false,
  disableViewOptions = false,
  loading = false,
  error = "",
  totalCount = 0,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    defaultColumn: {
      enableColumnFilter: false,
      enableGlobalFilter: false,
      enableSorting: false,

      cell: ({ getValue }) => {
        const value = getValue();

        if (value === null || value === undefined || value === "") {
          return "-";
        }

        return value;
      },
    },
    // ✅ Add these two
    manualPagination: true,
    rowCount: totalCount, // lets the table calculate pageCount correctly
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      pagination: {
        pageIndex: pagination.pageNumber - 1,
        pageSize: pagination.pageSize,
      },
    },
  });

  useEffect(() => {
    if (selectAllByDefault) {
      table.toggleAllRowsSelected(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectAllByDefault, data.length]);

  const isDataEmtpty =
    table.getRowModel().rows?.length === 0 && data.length === 0;

  return (
    <div>
      <div className="flex items-center justify-between py-4">
        <DataTableFilters table={table} />

        {/* <Input
          placeholder="Filter emails..."
          value={(table.getColumn("email")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("email")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        /> */}
        <div className="flex items-center gap-2">
          <If test={!disableViewOptions}>
            <DataTableViewOptions table={table} />
          </If>
          <If test={!disableTableSettings}>
            <DataTableSettings table={table} />
          </If>
        </div>
      </div>
      <div className="overflow-hidden rounded-md border">
        <Table>
          {/* Table Columns */}
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>

          {/* Table Body */}
          <TableBody>
            {/* Loading Skeleton */}
            <If test={loading}>
              {Array.from({ length: pagination.pageSize }).map((_, index) => (
                <TableRow key={index}>
                  {columns.map((column) => (
                    <TableCell key={`${column.id}-${index}`} className="h-12">
                      <Skeleton className={getSkeletonClassName(index + 1)} />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </If>

            {/* Error State */}
            <If test={!!error && !loading}>
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  <Typography.error>{error}</Typography.error>
                </TableCell>
              </TableRow>
            </If>

            {/* Table Rows */}
            <If test={!isDataEmtpty}>
              {table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="h-12">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </If>

            {/* Empty State */}
            <If test={isDataEmtpty && !loading && !error}>
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  <Typography.small>No results.</Typography.small>
                </TableCell>
              </TableRow>
            </If>
          </TableBody>
        </Table>
      </div>
      <DataTablePagination
        totalCount={totalCount}
        table={table}
        pagination={pagination}
      />
    </div>
  );
}
