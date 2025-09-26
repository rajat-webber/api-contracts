/**
 * Generic API request wrapper
 * @template P - Path parameters type
 * @template Q - Query parameters type  
 * @template B - Request body type
 */
export interface ApiRequest<P = {}, Q = {}, B = {}> {
  params: P;
  query: Q;
  body: B;
}

/**
 * Paginated request query parameters
 */
export interface PaginationQuery {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * Search request query parameters
 */
export interface SearchQuery extends PaginationQuery {
  search?: string;
  filters?: Record<string, any>;
}
