import { Worker } from "bullmq";
import IORedis from "ioredis";
import { logger } from "../utils/logger";

const connection = new IORedis({
  host: "127.0.0.1",
  port: 6379,
  maxRetriesPerRequest: null,
});

export const issueWorker = new Worker(
  "issue-queue",
  async (job) => {
    logger.info(`🚀 Processing job: ${job.id}`);

    const data = job.data;

    logger.info(`📩 Issue Data: ${JSON.stringify(data)}`);

    // 👉 Later: AI logic here

    return true;
  },
  { connection },
);

issueWorker.on("completed", (job) => {
  logger.info(`✅ Job completed: ${job.id}`);
});

issueWorker.on("failed", (job, err) => {
  logger.error(`❌ Job failed: ${job?.id} - ${err.message}`);
});
