import { type Column, type Table } from "@tanstack/react-table";
import { Button } from "../button";
import { CirclePlusIcon, X } from "lucide-react";
import { Typography } from "../typography";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../dropdown-menu";
import { ScrollArea } from "../scroll-area";
import { Separator } from "../separator";
import { Badge } from "../badge";
import { Checkbox } from "../checkbox";
import { Tooltip, TooltipContent, TooltipTrigger } from "../tooltip";

function ColumnFilter<TData>({ column }: { column: Column<TData, unknown> }) {
  if (column.columnDef?.meta?.label && column.getCanFilter()) {
    const filterValue = column.getFilterValue();
    const isColumnFiltered = column.getIsFiltered();

    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="border-dashed">
            <CirclePlusIcon />
            {column.columnDef?.meta?.label}
            {isColumnFiltered ? (
              <>
                <Separator
                  orientation="vertical"
                  className="data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px mx-0.5 data-[orientation=vertical]:h-4"
                />
                <Badge variant="secondary">1</Badge>
              </>
            ) : null}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="min-w-36">
          <ScrollArea className="h-60">
            {column.columnDef.meta?.filterOptions?.map((option, index) => (
              <DropdownMenuItem
                key={index}
                className="gap-3"
                onClick={() =>
                  column.setFilterValue(
                    option.value === filterValue ? undefined : option.value
                  )
                }
              >
                <Checkbox
                  id={`${option}_checkbox`}
                  checked={option.value === filterValue}
                />
                {option.label}
              </DropdownMenuItem>
            ))}
          </ScrollArea>
          {isColumnFiltered ? (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => column.setFilterValue(undefined)}
              >
                <X />
                Clear
              </DropdownMenuItem>
            </>
          ) : null}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return null;
}

export function DataTableFilters<TData>({ table }: { table: Table<TData> }) {
  const columns = table
    .getAllColumns()
    .filter((column) => column.columnDef?.meta?.label && column.getCanFilter());

  const hasFilters = table.getState().columnFilters.length > 0;

  if (!columns.length) {
    return <div></div>;
  }

  return (
    <div className="flex items-center gap-2">
      <Typography.small>Filters:</Typography.small>
      {columns.map((column) => (
        <ColumnFilter key={column.id} column={column} />
      ))}
      <Tooltip>
        <TooltipTrigger>
          <Button
            size="sm"
            variant="outline"
            onClick={() => table.setColumnFilters([])}
            disabled={!hasFilters}
          >
            <X />
            Reset
          </Button>
        </TooltipTrigger>
        {!hasFilters && <TooltipContent>Filters not applied</TooltipContent>}
      </Tooltip>
    </div>
  );
}
