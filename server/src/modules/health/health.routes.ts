/**
 * Health-check module.
 *
 * Lightweight probe used by load balancers, container orchestrators, and
 * uptime monitors. Intentionally does not depend on MongoDB to keep the
 * check fast; add a separate `/api/health/ready` for deep checks later.
 */

import { Router } from "express";
import { ApiResponse } from "@labourera/types";

export const healthRouter: Router = Router();

healthRouter.get("/", (_req, res) => {
  const body: ApiResponse<{ status: "ok"; uptime: number }> = {
    success: true,
    data: { status: "ok", uptime: process.uptime() },
  };
  res.status(200).json(body);
});
