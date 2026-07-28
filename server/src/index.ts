/**
 * Application entry point.
 *
 * Responsibilities:
 *  - Build the Express app (see ./app.ts)
 *  - Connect to MongoDB
 *  - Start the HTTP server with graceful shutdown
 *
 * All wiring lives here; business logic lives in feature modules under ./modules/*.
 */

import { getServerEnv } from "@labourera/config";
import { logger } from "./config/logger.js";
import { connectMongo, disconnectMongo } from "./config/mongo.js";
import { createApp } from "./app.js";

async function main(): Promise<void> {
  const env = getServerEnv();

  await connectMongo();

  const app = createApp();
  const server = app.listen(env.PORT, () => {
    logger.info(
      { port: env.PORT, env: env.NODE_ENV },
      `${env.NODE_ENV} server listening`,
    );
  });

  const shutdown = async (signal: string): Promise<void> => {
    logger.info({ signal }, "shutdown signal received");
    server.close(async () => {
      await disconnectMongo();
      logger.info("server closed cleanly");
      process.exit(0);
    });
  };

  process.on("SIGINT", () => void shutdown("SIGINT"));
  process.on("SIGTERM", () => void shutdown("SIGTERM"));
}

main().catch((e: unknown) => {
  // eslint-disable-next-line no-console
  console.error("fatal startup error", e);
  process.exit(1);
});
