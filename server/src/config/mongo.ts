/**
 * MongoDB connection lifecycle.
 *
 * Uses Mongoose. Connection options are intentionally minimal —
 * add pooling / timeouts here as load grows.
 */

import mongoose from "mongoose";
import { getServerEnv } from "@labourera/config";
import { logger } from "./logger.js";

let connected = false;

export async function connectMongo(): Promise<void> {
  if (connected) return;
  const env = getServerEnv();
  await mongoose.connect(env.MONGODB_URI, { dbName: env.MONGODB_DB_NAME });
  connected = true;
  logger.info({ db: env.MONGODB_DB_NAME }, "mongo connected");
}

export async function disconnectMongo(): Promise<void> {
  if (!connected) return;
  await mongoose.disconnect();
  connected = false;
  logger.info("mongo disconnected");
}
