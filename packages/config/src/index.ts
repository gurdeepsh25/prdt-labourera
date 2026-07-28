/**
 * Shared runtime configuration.
 *
 * Centralizes access to environment variables and platform-wide constants
 * so that server, web, and mobile clients agree on naming and defaults.
 *
 * Never log secrets. Only use `loadConfig()` at process startup.
 */

export * from "./constants";
export * from "./env";
