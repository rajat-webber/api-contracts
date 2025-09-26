/**
 * Pagination metadata for paginated responses
 */
export interface PaginationMeta {
  page: number;           // Current page number
  limit: number;          // Items per page
  total: number;          // Total number of items
  totalPages: number;     // Total number of pages
  hasNext: boolean;       // Whether there is a next page
  hasPrev: boolean;       // Whether there is a previous page
}

/**
 * Standard success response envelope
 * @template T - Data payload type
 */
export interface ApiResponse<T = unknown> {
  status: 'success';
  data: T;
  message?: string;
  pagination?: PaginationMeta;
  meta?: {
    timestamp?: string;
    requestId?: string;
    [key: string]: unknown;
  };
}

/**
 * Paginated response wrapper
 * @template T - Array item type
 */
export interface PaginatedResponse<T = unknown> {
  status: 'success';
  data: T[];
  message?: string;
  pagination: PaginationMeta;
  meta: {
    timestamp?: string;
    requestId?: string;
    [key: string]: unknown;
  };
}
