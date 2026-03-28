type PaginatedResponse<T, K extends string = "data"> = {
    page: number;
    page_size: number;
    total: number;
    total_pages: number;
} & Record<K, T>;

export type { PaginatedResponse };