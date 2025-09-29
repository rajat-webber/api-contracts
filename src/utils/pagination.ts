import { PaginationMeta } from '../types/response';

/**
 * Helper function to calculate pagination metadata
 * @param page - Current page number
 * @param limit - Items per page
 * @param total - Total number of items
 * @returns Pagination metadata object
 */
export function calculatePagination(page: number, limit: number, total: number): PaginationMeta {
  const totalPages = Math.ceil(total / limit);
  return {
    page,
    limit,
    total,
    totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  };
}

/**
 * Helper function to create default pagination for requests
 * @param page - Page number from query (optional)
 * @param limit - Limit from query (optional)
 * @param defaultLimit - Default limit if not provided (default: 10)
 * @param maxLimit - Maximum allowed limit (default: 100)
 * @returns Normalized pagination parameters
 */
export function normalizePaginationParams(
  page?: number | string,
  limit?: number | string,
  defaultLimit: number = 10,
  maxLimit: number = 100
): { page: number; limit: number } {
  const normalizedPage = Math.max(1, Number(page) || 1);
  const normalizedLimit = Math.min(maxLimit, Math.max(1, Number(limit) || defaultLimit));
  
  return {
    page: normalizedPage,
    limit: normalizedLimit,
  };
}