import { prisma } from "../../lib/prisma";
import { fileQueue } from "../queues/fileQueue";

export const createFile = async (file: Express.Multer.File) => {
  console.log("Loaded from:", import.meta.url);
  console.log("=== NEW createFile() ===");
  console.log("file services");

  const uploadedFile = await prisma.file.create({
    data: {
      filename: file.filename,
      mimeType: file.mimetype,
      size: file.size,
      originalPath: file.path,
      status: "PENDING",
    },
  });

  // Create processing job
  const processingJob = await prisma.processingJob.create({
    data: {
      fileId: uploadedFile.id,
      status: "QUEUED",
      progress: 0,
      attempts: 0,
    },
  });

  // Add job to BullMQ
  const job = await fileQueue.add(
    "process-file",
    {
      fileId: uploadedFile.id,
      jobId: processingJob.id,
      filePath: uploadedFile.originalPath,
      mimeType: uploadedFile.mimeType,
    },
    //retries start for dLq
    {
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 500,
      },
      removeOnComplete: 100,
      removeOnFail: false,
    },
  );
  console.log("Job ID:", job.id);
  console.log("Attempts:", job.opts.attempts);
  console.log("Backoff:", job.opts.backoff);

  return uploadedFile;
};
