/**
 * Type-safe environment variable accessors.
 *
 * Each app is responsible for providing values via process.env (or a compatible
 * shim such as react-native-config on mobile). Defaults here are intentionally
 * permissive for development only.
 */

export type NodeEnv = "development" | "test" | "production";

export interface PublicEnv {
  NODE_ENV: NodeEnv;
  API_BASE_URL: string;
}

export interface ServerEnv extends PublicEnv {
  PORT: number;
  MONGODB_URI: string;
  MONGODB_DB_NAME: string;
  JWT_SECRET: string;
  CORS_ORIGIN: string;
}

/** Public env (safe for both server and client). */
export function getPublicEnv(): PublicEnv {
  return {
    NODE_ENV: (process.env.NODE_ENV as NodeEnv) ?? "development",
    API_BASE_URL:
      process.env.NEXT_PUBLIC_API_BASE_URL ??
      process.env.API_BASE_URL ??
      "http://localhost:4000",
  };
}

/** Server-only env. Call this only on the server. */
export function getServerEnv(): ServerEnv {
  const port = Number(process.env.PORT ?? 4000);
  return {
    NODE_ENV: (process.env.NODE_ENV as NodeEnv) ?? "development",
    API_BASE_URL: process.env.API_BASE_URL ?? "http://localhost:4000",
    PORT: Number.isFinite(port) ? port : 4000,
    MONGODB_URI: process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017",
    MONGODB_DB_NAME: process.env.MONGODB_DB_NAME ?? "labourera",
    JWT_SECRET: process.env.JWT_SECRET ?? "dev-only-change-me",
    CORS_ORIGIN: process.env.CORS_ORIGIN ?? "http://localhost:3000",
  };
}
