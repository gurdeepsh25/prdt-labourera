/**
 * API contract types — shared between server and clients.
 *
 * Keep this file free of runtime code; only `type` and `interface` declarations.
 */

/** Standard JSON API success response wrapper. */
export interface ApiResponse<T> {
  success: true;
  data: T;
  message?: string;
}

/** Standard JSON API error response wrapper. */
export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

/** Union type for any API response. */
export type ApiResult<T> = ApiResponse<T> | ApiErrorResponse;

/** Generic paginated response. */
export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
