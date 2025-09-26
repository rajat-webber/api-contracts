import { ErrorCode } from "../enums/errorCodes";

/**
 * Standard error response envelope with flexible errors array
 */
export interface ApiErrorResponse {
  code: ErrorCode;                 // Error code integer
  status: 'error';                 // Always 'error' for error responses
  message: string;                 // Human-readable message describing the error
  errors: (string | object)[];     // Array of error details (strings or objects)
}

/**
 * Validation error object structure for detailed field-level errors
 */
export interface ValidationError {
  field: string;
  message: string;
  value?: unknown;
}

/**
 * Generic error object for structured error details
 */
export interface ErrorDetail {
  type?: string;
  message: string;
  context?: Record<string, unknown>;
}

/**
 * Database error object
 */
export interface DatabaseError {
  operation: string;
  table?: string;
  constraint?: string;
  message: string;
}

/**
 * Authentication error object
 */
export interface AuthError {
  reason: 'invalid_token' | 'expired_token' | 'missing_token' | 'insufficient_permissions';
  message: string;
  requiredPermissions?: string[];
}
