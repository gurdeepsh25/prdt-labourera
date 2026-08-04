/**
 * Type-safe environment variable accessors.
 *
 * Isomorphic: works in Node (server, RN bundle), browser (Next.js client),
 * and React Native. Uses a `globalThis` shim so this module compiles in any
 * environment without depending on `@types/node` being installed in the
 * consuming app.
 *
 * Reading rules:
 *  - `getPublicEnv()` — safe to call anywhere (server, web client, mobile).
 *    Only reads values that are intended to be public (prefix `NEXT_PUBLIC_*`
 *    on web, or `EXPO_PUBLIC_*` / a native shim on mobile).
 *  - `getServerEnv()` — server-only. Throws if called from a browser bundle.
 *
 * Defaults are intentionally permissive for development only. In production,
 * every value should be explicitly provided via a real env file.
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

// ─────────────────────────────────────────────────────────────────────────────
// Runtime-safe `process.env` accessor.
//
// We type `process` as a structural `Record<string, string | undefined>` so the
// same source compiles whether or not `@types/node` is installed in the
// consuming app. At runtime we read from `globalThis` which exists everywhere.
// ─────────────────────────────────────────────────────────────────────────────

type EnvRecord = Record<string, string | undefined>;

interface ProcessLike {
  env: EnvRecord;
}

declare const process: ProcessLike | undefined;

function readEnv(key: string, fallback?: string): string | undefined {
  // 1. Try the real Node global if it exists (server, RN bundle, SSR).
  if (typeof process !== "undefined" && process.env) {
    const v = process.env[key];
    if (typeof v === "string" && v.length > 0) return v;
  }
  // 2. Try `globalThis` so injected env (e.g. via DefinePlugin / buildConfig)
  //    is readable in any environment.
  const g = globalThis as unknown as { __ENV__?: EnvRecord; env?: EnvRecord };
  const fromGlobal = g.__ENV__?.[key] ?? g.env?.[key];
  if (typeof fromGlobal === "string" && fromGlobal.length > 0)
    return fromGlobal;
  return fallback;
}

/** Public env (safe for both server and client). */
export function getPublicEnv(): PublicEnv {
  return {
    NODE_ENV: (readEnv("NODE_ENV") as NodeEnv) ?? "development",
    // On web, Next.js exposes NEXT_PUBLIC_* at build time. On RN, the shim
    // populates the same key. Server falls back to API_BASE_URL.
    API_BASE_URL:
      readEnv("NEXT_PUBLIC_API_BASE_URL") ??
      readEnv("API_BASE_URL") ??
      "http://localhost:4000",
  };
}

/**
 * Server-only env. Throws if invoked from a browser bundle so we never
 * accidentally expose secrets to the client.
 */
export function getServerEnv(): ServerEnv {
  if (
    typeof process === "undefined" ||
    typeof (globalThis as { window?: unknown }).window !== "undefined"
  ) {
    throw new Error(
      "getServerEnv() was called in a non-server environment. " +
        "This function must only be used on the server / during SSR / in API routes.",
    );
  }

  const portRaw = readEnv("PORT", "4000");
  const port = Number(portRaw);
  return {
    NODE_ENV: (readEnv("NODE_ENV") as NodeEnv) ?? "development",
    API_BASE_URL: readEnv("API_BASE_URL") ?? "http://localhost:4000",
    PORT: Number.isFinite(port) ? port : 4000,
    MONGODB_URI: readEnv("MONGODB_URI") ?? "mongodb://127.0.0.1:27017",
    MONGODB_DB_NAME: readEnv("MONGODB_DB_NAME") ?? "labourera",
    JWT_SECRET: readEnv("JWT_SECRET") ?? "dev-only-change-me",
    CORS_ORIGIN: readEnv("CORS_ORIGIN") ?? "http://localhost:3000",
  };
}
