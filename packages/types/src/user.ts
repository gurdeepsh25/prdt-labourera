/**
 * User-related domain types.
 *
 * Extend with additional roles (worker, employer, admin, etc.) as features grow.
 */

/** User roles available in the platform. */
export type UserRole = "client" | "admin" | "worker" | "employer";

/** Base user fields shared across clients and server. */
export interface User {
  id: string;
  email: string;
  role: UserRole;
  createdAt: string; // ISO-8601
  updatedAt: string; // ISO-8601
}

/** Subset of User safe to send to non-admin clients. */
export type PublicUser = Pick<User, "id" | "role">;
