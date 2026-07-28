import { Worker } from "bullmq";
import { processFile } from "../processors";
import { redis } from "../redis";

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
