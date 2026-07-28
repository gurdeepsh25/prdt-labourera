/**
 * Express app factory.
 *
 * Kept separate from `index.ts` so tests can construct an app instance
 * without binding a real port.
 */

import express, { Application, NextFunction, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { pinoHttp } from "pino-http";
import { ZodError } from "zod";
import { getServerEnv } from "@labourera/config";
import { ApiErrorResponse } from "@labourera/types";
import { logger } from "./config/logger.js";
import { ApiError } from "./lib/apiError.js";
import { healthRouter } from "./modules/health/health.routes.js";

export function createApp(): Application {
  const env = getServerEnv();
  const app = express();

  // Core middleware
  app.use(helmet());
  app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: true }));

  if (env.NODE_ENV !== "test") {
    app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));
    app.use(pinoHttp({ logger }));
  }

  // Feature modules — each owns its routes, controller, service, and model.
  // Add new feature modules here as the product grows.
  app.use("/api/health", healthRouter);

  // 404
  app.use((_req, res) => {
    res.status(404).json({
      success: false,
      error: { code: "NOT_FOUND", message: "Route not found" },
    } satisfies ApiErrorResponse);
  });

  // Centralized error handler.
  app.use(
    (err: unknown, _req: Request, res: Response, _next: NextFunction): void => {
      if (err instanceof ZodError) {
        res.status(400).json({
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Invalid request payload",
            details: err.flatten(),
          },
        } satisfies ApiErrorResponse);
        return;
      }

      if (err instanceof ApiError) {
        res.status(err.status).json({
          success: false,
          error: { code: err.code, message: err.message, details: err.details },
        } satisfies ApiErrorResponse);
        return;
      }

      logger.error({ err }, "unhandled error");
      res.status(500).json({
        success: false,
        error: { code: "INTERNAL_ERROR", message: "Something went wrong" },
      } satisfies ApiErrorResponse);
    },
  );

  return app;
}
