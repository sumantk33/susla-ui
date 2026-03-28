import { PAGINATION_ACTIONS } from "@/constants/pagination-constants";
import { useState } from "react";

const pageNumberUtil = (
  action: string | number,
  currPageNumber: number,
  totalPages: number
) => {
  switch (action) {
    case PAGINATION_ACTIONS.FIRST_PAGE:
      return 1;
    case PAGINATION_ACTIONS.PREV_PAGE:
      return currPageNumber - 1;
    case PAGINATION_ACTIONS.NEXT_PAGE:
      return currPageNumber + 1;
    case PAGINATION_ACTIONS.LAST_PAGE:
      return totalPages;
    default:
      return Number(action);
  }
};

const usePaginationParams = (totalPages: number = 1, initPageSize?: number) => {
  const [pageSize, setPageSize] = useState<number>(initPageSize ?? 10);
  const [pageNumber, setPageNumber] = useState<number>(1);

  const pageSizeChangeHandler = (value: string | number) =>
    setPageSize(Number(value));

  const pageNumberChangeHandler = (value: string | number) => {
    setPageNumber(pageNumberUtil(value, pageNumber, totalPages));
  };

  return {
    pageSize,
    pageNumber,
    pageSizeChangeHandler,
    pageNumberChangeHandler,
    setPageSize,
  };
};

export { usePaginationParams };
