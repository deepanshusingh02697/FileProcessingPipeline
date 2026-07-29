import { Worker } from "bullmq";
import { processFile } from "../processors";
import { redis } from "../redis";
import { prisma } from "../../lib/prisma";

export const fileWorker = new Worker(
  "file-processing",

  async (job) => {
    console.log("Received job:", job.id);

    try {
      await processFile(job.data);

      console.log("Job completed:", job.id);
    } catch (error) {
      console.log("Job failed:", job.id);

      throw error;
    }
  },
  {
    connection: redis,
  },
);
fileWorker.on("active", async (job) => {
  await prisma.processingJob.update({
    where: {
      id: job.data.jobId,
    },
    data: {
      attempts: job.attemptsMade + 1,
    },
  });

  console.log(`Processing attempt ${job.attemptsMade + 1}`);
});
fileWorker.on("failed", async (job, err) => {
  if (!job) return;

  console.log(
    `Job ${job.id} failed (${job.attemptsMade}/${job.opts.attempts})`,
  );

  if (job.attemptsMade === job.opts.attempts) {
    console.log("Job moved to Dead Letter");

    await prisma.processingJob.update({
      where: {
        id: job.data.jobId,
      },
      data: {
        status: "DEAD_LETTER",
        error: err.message,
      },
    });

    await prisma.file.update({
      where: {
        id: job.data.fileId,
      },
      data: {
        status: "FAILED",
      },
    });
  }
});
