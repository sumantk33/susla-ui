import { type ColumnDef } from "@tanstack/react-table";

interface PaginationProps {
  pageSize: number;
  pageNumber: number;
  pageSizeChangeHandler: (pageSize: number | string) => void;
  pageNumberChangeHandler: (pageNumber: number | string) => void;
  setPageSize: (pageSize: number) => void;
}

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  pagination: PaginationProps;
  selectAllByDefault?: boolean;
  disableViewOptions?: boolean;
  disableTableSettings?: boolean;
  loading?: boolean;
  error?: string;
  totalCount?: number;
}

export type { ColumnDef, DataTableProps, PaginationProps };
