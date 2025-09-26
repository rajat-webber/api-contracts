import { Request, Response, NextFunction } from 'express';
import { ApiErrorResponse } from '../types/error';
import { ErrorCode } from '../enums/errorCodes';
import { HttpStatus } from '../enums/httpStatus';

/**
 * Global error handler middleware
 */
export function errorHandler(
  err: any,
  req: Request,
  res: Response<ApiErrorResponse>,
  next: NextFunction
) {
//   console.error('[Error Handler]:', err);

  if (err.code && err.message) {
    const status = typeof err.code === 'number' ? err.code : HttpStatus.INTERNAL_ERROR;
    const response: ApiErrorResponse = {
      code: err.code,
      status: 'error',
      message: err.message,
      errors: err.errors || []
    };
    return res.status(status).json(response);
  }

  const response: ApiErrorResponse = {
    code: ErrorCode.INTERNAL_ERROR,
    status: 'error',
    message: 'An unexpected error occurred',
    errors: [err.message || 'Unknown error']
  };
  return res.status(HttpStatus.INTERNAL_ERROR).json(response);
}

/**
 * Custom application error class
 */
export class AppError extends Error {
  public readonly code: number | string;
  public readonly errors: (string | object)[];

  constructor(
    code: number | string,
    message: string,
    errors: (string | object)[] = []
  ) {
    super(message);
    this.code = code;
    this.errors = errors;
    this.name = 'AppError';
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, AppError);
    }
  }
}

/**
 * 404 Not Found handler
 */
export function notFoundHandler(req: Request, res: Response<ApiErrorResponse>) {
  res.status(HttpStatus.NOT_FOUND).json({
    code: ErrorCode.NOT_FOUND,
    status: 'error',
    message: `Resource not found: ${req.originalUrl}`,
    errors: []
  });
}
