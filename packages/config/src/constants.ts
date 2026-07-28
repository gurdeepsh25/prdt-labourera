/**
 * Platform-wide constants.
 *
 * Add only values that are *truly* shared across server and clients.
 * Avoid leaking implementation details from any single app.
 */

export const APP_NAME = "LabourEra" as const;

/** Default API page size for paginated endpoints. */
export const DEFAULT_PAGE_SIZE = 20;

/** Maximum allowed page size for paginated endpoints. */
export const MAX_PAGE_SIZE = 100;
