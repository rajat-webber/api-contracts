# @webberec/api-contracts

Shared TypeScript types and utilities for consistent API contracts across Webber Electrocorp microservices.

## Features

- **Standardized Request/Response Types** with pagination support
- **Flexible Error Response Structure** supporting both string and object error arrays
- **Comprehensive Error Handling** with custom error classes
- **HTTP Status Code Management** with error code mapping
- **Pagination Utilities** with metadata calculation
- **TypeScript Support** with full type definitions
- **Express Middleware** for validation and error handling

## Installation

```bash
npm install @webberec/api-contracts
```

## Quick Start

### Basic Usage

```typescript
import { 
  ApiRequest, 
  ApiResponse, 
  ApiErrorResponse,
  ErrorCode,
  HttpStatus 
} from '@webberec/api-contracts';

// Define your request/response types
interface User {
  id: string;
  email: string;
  name: string;
}

type CreateUserRequest = ApiRequest<{}, {}, { email: string; name: string }>;

// Use in your Express route
app.post('/users', async (req: CreateUserRequest, res) => {
  const user = await createUser(req.body);
  
  const response: ApiResponse<User> = {
    status: 'success',
    data: user,
    message: 'User created successfully'
  };
  
  res.status(HttpStatus.CREATED).json(response);
});
```

## API Reference

### Request Types

#### `ApiRequest<P, Q, B>`
Generic request wrapper for typed path params, query params, and body.

```typescript
interface ApiRequest<P = {}, Q = {}, B = {}> {
  params: P;
  query: Q;
  body: B;
}
```

**Example:**
```typescript
type GetUserRequest = ApiRequest<
  { id: string },           // Path params
  { include?: string },     // Query params  
  {}                       // Request body
>;
```

#### `PaginationQuery`
Standard pagination parameters.

```typescript
interface PaginationQuery {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
```

#### `SearchQuery`
Search parameters with pagination.

```typescript
interface SearchQuery extends PaginationQuery {
  search?: string;
  filters?: Record<string, any>;
}
```

### Response Types

#### `ApiResponse<T>`
Standard success response envelope.

```typescript
interface ApiResponse<T = unknown> {
  status: 'success';
  data: T;
  message?: string;
  meta?: {
    timestamp?: string;
    requestId?: string;
    [key: string]: unknown;
  };
}
```

**Example:**
```typescript
const response: ApiResponse<User[]> = {
  status: 'success',
  data: users,
  message: 'Users retrieved successfully',
  meta: {
    timestamp: '2025-09-26T15:30:00Z',
    requestId: 'req-12345'
  }
};
```

#### `PaginatedResponse<T>`
Paginated data response.

```typescript
interface PaginatedResponse<T = unknown> {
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
```

#### `PaginationMeta`
Pagination metadata.

```typescript
interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}
```

### Error Types

#### `ApiErrorResponse`
Standard error response format.

```typescript
interface ApiErrorResponse {
  code: number | string;
  status: 'error';
  message: string;
  errors: (string | object)[];
}
```

**Example with mixed error types:**
```typescript
const errorResponse: ApiErrorResponse = {
  code: 400,
  status: 'error',
  message: 'Validation failed',
  errors: [
    { field: 'email', message: 'Email is required', value: null },
    'Please provide all required fields'
  ]
};
```

#### `ValidationError`
Field-level validation error.

```typescript
interface ValidationError {
  field: string;
  message: string;
  value?: unknown;
}
```

#### `ErrorDetail`
Generic structured error detail.

```typescript
interface ErrorDetail {
  type?: string;
  message: string;
  context?: Record<string, unknown>;
}
```

### Enums

#### `ErrorCode`
Standard error codes with HTTP status values.

```typescript
enum ErrorCode {
  // Validation Errors (400)
  VALIDATION_ERROR = 400,
  INVALID_INPUT = 400,
  MISSING_REQUIRED_FIELD = 400,
  BAD_REQUEST = 400,

  // Authentication & Authorization
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  INVALID_TOKEN = 401,
  EXPIRED_TOKEN = 401,
  INSUFFICIENT_PERMISSIONS = 403,

  // Resource Errors
  NOT_FOUND = 404,
  ALREADY_EXISTS = 409,
  CONFLICT = 409,
  GONE = 410,

  // Request Errors
  METHOD_NOT_ALLOWED = 405,
  UNSUPPORTED_MEDIA_TYPE = 415,
  REQUEST_TOO_LARGE = 413,

  // Rate Limiting
  RATE_LIMIT_EXCEEDED = 429,
  QUOTA_EXCEEDED = 429,

  // Server Errors
  INTERNAL_ERROR = 500,
  SERVICE_UNAVAILABLE = 503,
  DATABASE_ERROR = 500,
  EXTERNAL_SERVICE_ERROR = 502,
  TIMEOUT = 504,

  // Business Logic Errors
  BUSINESS_RULE_VIOLATION = 422,
  INSUFFICIENT_BALANCE = 422,
  OPERATION_NOT_ALLOWED = 422,
  RESOURCE_LOCKED = 423,
}
```

#### `HttpStatus`
HTTP status codes.

```typescript
enum HttpStatus {
  OK = 200,
  CREATED = 201,
  ACCEPTED = 202,
  NO_CONTENT = 204,
  
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  CONFLICT = 409,
  UNPROCESSABLE_ENTITY = 422,
  TOO_MANY_REQUESTS = 429,
  
  INTERNAL_ERROR = 500,
  SERVICE_UNAVAILABLE = 503,
  // ... more status codes
}
```

## Error Handling

### AppError Class

Custom error class for consistent error throwing.

```typescript
import { AppError, ErrorCode } from '@webberec/api-contracts';

throw new AppError(
  ErrorCode.NOT_FOUND,
  'User not found',
  [`No user found with ID: ${userId}`]
);
```

### Global Error Handler

Express middleware for centralized error handling.

```typescript
import { errorHandler, notFoundHandler } from '@webberec/api-contracts';

// Apply to your Express app
app.use('/api', routes);

// Handle 404s
app.use('*', notFoundHandler);

// Global error handler (must be last)
app.use(errorHandler);
```

### HTTP Status Helpers

```typescript
import { HttpStatusHelper } from '@webberec/api-contracts';

HttpStatusHelper.isSuccess(200);      // true
HttpStatusHelper.isClientError(404);  // true
HttpStatusHelper.isServerError(500);  // true
HttpStatusHelper.isError(400);        // true
```

## Response Examples

### Success Response

```json
{
  "status": "success",
  "data": {
    "id": "user-123",
    "email": "john@example.com",
    "name": "John Doe"
  },
  "message": "User retrieved successfully"
}
```

### Paginated Response

```json
{
  "status": "success",
  "data": [
    { "id": "1", "name": "User 1" },
    { "id": "2", "name": "User 2" }
  ],
  "pagination": {
      "page": 1,
      "limit": 10,
      "total": 25,
      "totalPages": 3,
      "hasNext": true,
      "hasPrev": false
  },
  "meta": {
    "timestamp": "2025-09-26T15:30:00Z"
  }
}
```

### Error Response with Mixed Error Types

```json
{
  "code": 400,
  "status": "error",
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Valid email is required",
      "value": "invalid-email"
    },
    {
      "field": "age",
      "message": "Age must be at least 18",
      "value": 16
    },
    "Please correct the validation errors and try again"
  ]
}
```

### Business Logic Error

```json
{
  "code": 422,
  "status": "error",
  "message": "Insufficient balance for transaction",
  "errors": [
    {
      "type": "balance_check",
      "message": "Current balance: $50.00, Required: $100.00",
      "context": {
        "currentBalance": 50.00,
        "requiredAmount": 100.00,
        "currency": "USD"
      }
    },
    "Please add funds to your account or reduce the transaction amount"
  ]
}
```

## Complete Example

```typescript
import express from 'express';
import {
  ApiRequest,
  ApiResponse,
  PaginatedResponse,
  ApiErrorResponse,
  ErrorCode,
  HttpStatus,
  AppError,
  errorHandler,
  notFoundHandler,
  PaginationMeta
} from '@webberec/api-contracts';

const app = express();
app.use(express.json());

// Types
interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}

type CreateUserRequest = ApiRequest<{}, {}, { email: string; name: string }>;
type GetUserRequest = ApiRequest<{ id: string }, {}, {}>;
type GetUsersRequest = ApiRequest<{}, { page?: number; limit?: number; search?: string }, {}>;

// Mock data
const users: User[] = [];

// Helper function to calculate pagination
function calculatePagination(page: number, limit: number, total: number): PaginationMeta {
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

// Routes
app.post('/api/users', async (req: CreateUserRequest, res: express.Response<ApiResponse<User> | ApiErrorResponse>) => {
  try {
    const { email, name } = req.body;

    // Check if user already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      throw new AppError(
        ErrorCode.ALREADY_EXISTS,
        'User already exists',
        [
          { field: 'email', message: 'Email is already registered', value: email },
          'Please use a different email address'
        ]
      );
    }

    const user: User = {
      id: `user-${Date.now()}`,
      email,
      name,
      createdAt: new Date()
    };
    
    users.push(user);

    const response: ApiResponse<User> = {
      status: 'success',
      data: user,
      message: 'User created successfully',
      meta: {
        timestamp: new Date().toISOString()
      }
    };

    res.status(HttpStatus.CREATED).json(response);
  } catch (error) {
    throw error; // Will be handled by global error handler
  }
});

app.get('/api/users', async (req: GetUsersRequest, res: express.Response<PaginatedResponse<User>>) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const search = req.query.search;

  let filteredUsers = users;
  
  if (search) {
    const searchTerm = search.toLowerCase();
    filteredUsers = users.filter(u => 
      u.name.toLowerCase().includes(searchTerm) || 
      u.email.toLowerCase().includes(searchTerm)
    );
  }

  const total = filteredUsers.length;
  const startIndex = (page - 1) * limit;
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + limit);
  const pagination = calculatePagination(page, limit, total);

  const response: PaginatedResponse<User> = {
    status: 'success',
    data: paginatedUsers,
    message: search ? `Found ${total} users matching "${search}"` : undefined,
    pagination,
    meta: {
      timestamp: new Date().toISOString()
    }
  };

  res.json(response);
});

app.get('/api/users/:id', async (req: GetUserRequest, res: express.Response<ApiResponse<User>>) => {
  const user = users.find(u => u.id === req.params.id);
  
  if (!user) {
    throw new AppError(
      ErrorCode.NOT_FOUND,
      'User not found',
      [`No user found with ID: ${req.params.id}`]
    );
  }

  const response: ApiResponse<User> = {
    status: 'success',
    data: user
  };

  res.json(response);
});

// Apply error handling middleware
app.use('*', notFoundHandler);
app.use(errorHandler);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
```
## Changelog

### v1.0.2
- Update version

### v1.0.1
- Remove pagination from Generic ApiResponse

### v1.0.0
- Initial release
- Basic request/response types
- Error handling utilities
- Pagination support
- HTTP status management

---

**Made with ❤️ for consistent APIs across Webber Electrocorp microservices**
