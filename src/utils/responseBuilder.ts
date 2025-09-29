import { ErrorCode } from '../enums/errorCodes';
import { ApiResponse, PaginatedResponse, PaginationMeta } from '../types/response';
import { ApiErrorResponse } from '../types/error';

/**
 * Create a standardized success response
 * @template T - Data payload type
 * @param data - The response data
 * @param message - Optional success message
 * @param pagination - Optional pagination metadata
 * @param meta - Optional metadata object
 * @returns Formatted success response
 */
export function createSuccessResponse<T>(
  data: T,
message?: string,
  pagination?: PaginationMeta,
  meta?: { [key: string]: unknown }
): ApiResponse<T> {
  const response: ApiResponse<T> = {
    status: 'success',
    data,
  };

  if (message) {
    response.message = message;
  }

  if (pagination) {
    response.pagination = pagination;
  }

  if (meta) {
    response.meta = meta;
  }

  return response;
}

/**
 * Create a paginated success response
 * @template T - Array item type
 * @param data - The array of response data
 * @param pagination - Pagination metadata
 * @param message - Optional success message
 * @param meta - Optional metadata object
 * @returns Formatted paginated response
 */
export function createPaginatedResponse<T>(
  data: T[],
  pagination: PaginationMeta,
  message?: string,
  meta?: { [key: string]: unknown }
): PaginatedResponse<T> {
  const response: PaginatedResponse<T> = {
    status: 'success',
    data,
    pagination,
    meta: meta || {},
  };

  if (message) {
    response.message = message;
  }

  return response;
}

/**
 * Create a standardized error response
 * @param code - Error code from ErrorCode enum
 * @param message - Human-readable error message
 * @param errors - Array of error details (strings or objects)
 * @returns Formatted error response
 */
export function createErrorResponse(
  code: ErrorCode,
  message: string,
  errors?: (string | object)[]
): ApiErrorResponse {
  return {
    code,
    status: 'error',
    message,
    errors: errors || [],
  };
}