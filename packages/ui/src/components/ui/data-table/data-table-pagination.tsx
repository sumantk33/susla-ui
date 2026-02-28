import { type Table } from "@tanstack/react-table";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { PaginationProps } from "@/types/data-table-types";
import { PAGINATION_ACTIONS } from "@/constants/pagination-constants";
import type { ReactNode } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "../tooltip";

interface DataTablePaginationProps<TData> {
  table: Table<TData>;
  pagination: PaginationProps;
}

function PaginationTooltip({
  children,
  tooltip,
}: {
  children: ReactNode;
  tooltip: string;
}) {
  return (
    <Tooltip>
      <TooltipTrigger>{children}</TooltipTrigger>
      <TooltipContent>{tooltip}</TooltipContent>
    </Tooltip>
  );
}

export function DataTablePagination<TData>({
  table,
  pagination,
}: DataTablePaginationProps<TData>) {
  return (
    <div className="flex items-center justify-between px-2 my-2">
      <div className="text-muted-foreground flex-1 text-sm">
        {table.getFilteredSelectedRowModel().rows.length} of{" "}
        {table.getFilteredRowModel().rows.length} row(s) selected.
      </div>
      <div className="flex items-center space-x-2 lg:space-x-4">
        <div className="flex items-center space-x-2">
          <p className="text-sm font-medium">Rows per page</p>
          <Select
            value={`${table.getState().pagination.pageSize}`}
            onValueChange={(value) => pagination.pageSizeChangeHandler(value)}
          >
            <SelectTrigger className="h-8 w-fit">
              <SelectValue placeholder={table.getState().pagination.pageSize} />
            </SelectTrigger>
            <SelectContent side="bottom">
              {[10, 20, 50, 100].map((pageSize) => (
                <SelectItem key={pageSize} value={`${pageSize}`}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex w-[100px] items-center justify-center text-sm font-medium">
          Page {table.getPageCount() > 0 ? table.getState().pagination.pageIndex + 1 : 0} of{" "}
          {table.getPageCount()}
        </div>
        <div className="flex items-center space-x-2">
          <PaginationTooltip tooltip="Go to first page">
            <Button
              variant="outline"
              size="icon"
              className="size-8 flex"
              onClick={() =>
                pagination.pageNumberChangeHandler(
                  PAGINATION_ACTIONS.FIRST_PAGE
                )
              }
              disabled={!table.getCanPreviousPage()}
            >
              <ChevronsLeft />
            </Button>
          </PaginationTooltip>
          <PaginationTooltip tooltip="Go to previous page">
            <Button
              variant="outline"
              size="icon"
              className="size-8"
              onClick={() =>
                pagination.pageNumberChangeHandler(PAGINATION_ACTIONS.PREV_PAGE)
              }
              disabled={!table.getCanPreviousPage()}
            >
              <ChevronLeft />
            </Button>
          </PaginationTooltip>
          <PaginationTooltip tooltip="Go to next page">
            <Button
              variant="outline"
              size="icon"
              className="size-8"
              onClick={() =>
                pagination.pageNumberChangeHandler(PAGINATION_ACTIONS.NEXT_PAGE)
              }
              disabled={!table.getCanNextPage()}
            >
              <ChevronRight />
            </Button>
          </PaginationTooltip>
          <PaginationTooltip tooltip="Go to last page">
            <Button
              variant="outline"
              size="icon"
              className="size-8 flex"
              onClick={() =>
                pagination.pageNumberChangeHandler(PAGINATION_ACTIONS.LAST_PAGE)
              }
              disabled={!table.getCanNextPage()}
            >
              <ChevronsRight />
            </Button>
          </PaginationTooltip>
        </div>
      </div>
    </div>
  );
}
